import type {
  KendraOpenStatus,
  SiteSettings,
  StatusOverride,
  WeeklyHour,
} from "@/types/database";

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function formatTime12Hour(time24?: string | null): string {
  if (!time24 || typeof time24 !== "string") return "";
  const [hourStr, minStr] = time24.split(":");
  const hourNum = Number(hourStr);
  const minNum = Number(minStr);
  if (Number.isNaN(hourNum) || Number.isNaN(minNum)) return time24;
  const suffix = hourNum >= 12 ? "PM" : "AM";
  const hour12 = hourNum % 12 === 0 ? 12 : hourNum % 12;
  return `${hour12}:${String(minNum).padStart(2, "0")} ${suffix}`;
}

export function formatISTDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function getEndOfTodayISTIso(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const dateStr = formatter.format(now); // YYYY-MM-DD in IST
  return new Date(`${dateStr}T23:59:59+05:30`).toISOString();
}

export function getISTNowParts(now: Date = new Date()): {
  dayIndex: number;
  minutesSinceMidnight: number;
} {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayPart = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourPart = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minutePart = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const normalizedHour = hourPart === 24 ? 0 : hourPart;
  const dayIndex = WEEKDAY_MAP[weekdayPart] ?? 1;
  const minutesSinceMidnight = normalizedHour * 60 + minutePart;

  return { dayIndex, minutesSinceMidnight };
}

function toMinutes(time24?: string | null): number {
  if (!time24 || typeof time24 !== "string") return 0;
  const [h, m] = time24.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

function findNextOpenText(
  weeklyHours: WeeklyHour[],
  currentDayIndex: number
): string {
  for (let offset = 1; offset <= 7; offset++) {
    const checkIdx = (currentDayIndex + offset) % 7;
    const candidate = weeklyHours.find((h) => h.day_of_week === checkIdx);
    if (candidate && !candidate.is_holiday) {
      const dayLabel = offset === 1 ? "tomorrow" : candidate.day_name;
      return `${dayLabel} ${formatTime12Hour(candidate.open_time)}`;
    }
  }
  return "next working day";
}

export function getTodayModalSummary(
  weeklyHours: WeeklyHour[],
  now: Date = new Date()
): string {
  const { dayIndex } = getISTNowParts(now);
  const today = weeklyHours.find((h) => h.day_of_week === dayIndex);
  if (!today) return "Today's timing is not configured.";
  if (today.is_holiday) return `Today (${today.day_name}): Weekly Holiday`;

  const base = `Today: ${formatTime12Hour(today.open_time)} – ${formatTime12Hour(today.close_time)}`;
  if (today.break_enabled && today.break_start && today.break_end) {
    const label = today.break_label?.trim() || "Break";
    return `${base} · ${label}: ${formatTime12Hour(today.break_start)} – ${formatTime12Hour(today.break_end)}`;
  }
  return `${base} · No break today`;
}

export function computeKendraStatus(
  settings: Pick<
    SiteSettings,
    "status_override" | "status_override_until" | "status_override_scope" | "closed_reason"
  >,
  weeklyHours: WeeklyHour[],
  now: Date = new Date()
): KendraOpenStatus {
  const { dayIndex, minutesSinceMidnight } = getISTNowParts(now);
  const todayHour = weeklyHours.find((h) => h.day_of_week === dayIndex);

  const hasBreakToday = Boolean(
    todayHour &&
      !todayHour.is_holiday &&
      todayHour.break_enabled &&
      todayHour.break_start &&
      todayHour.break_end
  );

  const todayBreakText =
    hasBreakToday && todayHour
      ? `${todayHour.break_label?.trim() || "Break"} ${formatTime12Hour(todayHour.break_start)} – ${formatTime12Hour(todayHour.break_end)}`
      : null;

  const todayTimingText = todayHour
    ? todayHour.is_holiday
      ? `${todayHour.day_name}: Weekly Holiday`
      : `${todayHour.day_name}: ${formatTime12Hour(todayHour.open_time)} – ${formatTime12Hour(todayHour.close_time)}`
    : "Timings not configured";

  // Check if a timed override has expired
  let effectiveMode: StatusOverride = settings.status_override ?? "auto";
  let overrideExpired = false;
  let overrideUntilFormatted: string | null = null;

  if (effectiveMode !== "auto" && settings.status_override_until) {
    const untilDate = new Date(settings.status_override_until);
    if (!Number.isNaN(untilDate.getTime())) {
      if (untilDate.getTime() <= now.getTime()) {
        effectiveMode = "auto";
        overrideExpired = true;
      } else {
        overrideUntilFormatted = formatISTDateTime(settings.status_override_until);
      }
    }
  }

  // 1. Force Closed
  if (effectiveMode === "force_closed") {
    const nextOpen = findNextOpenText(weeklyHours, dayIndex);
    const reason =
      settings.closed_reason?.trim() ||
      (overrideUntilFormatted
        ? `Closed until ${overrideUntilFormatted}`
        : `Opens ${nextOpen}`);

    return {
      state: "closed",
      isOpen: false,
      label: "Closed",
      reason,
      todayTimingText,
      todayBreakText,
      effectiveMode,
      overrideExpired,
      overrideUntilFormatted,
      istDayIndex: dayIndex,
    };
  }

  // 2. Force Open
  if (effectiveMode === "force_open") {
    const reason = overrideUntilFormatted
      ? `Open until ${overrideUntilFormatted}`
      : "Open now — visit or enquire on WhatsApp.";

    return {
      state: "open",
      isOpen: true,
      label: "Open Now",
      reason,
      todayTimingText,
      todayBreakText,
      effectiveMode,
      overrideExpired,
      overrideUntilFormatted,
      istDayIndex: dayIndex,
    };
  }

  // 3. Auto (Usual / Regular Timing + Break Time)
  if (!todayHour) {
    return {
      state: "closed",
      isOpen: false,
      label: "Closed",
      reason: "Schedule unavailable",
      todayTimingText,
      todayBreakText,
      effectiveMode: "auto",
      overrideExpired,
      overrideUntilFormatted: null,
      istDayIndex: dayIndex,
    };
  }

  if (todayHour.is_holiday) {
    const nextOpen = findNextOpenText(weeklyHours, dayIndex);
    return {
      state: "closed",
      isOpen: false,
      label: "Closed",
      reason: `Weekly holiday · Opens ${nextOpen}`,
      todayTimingText,
      todayBreakText: null,
      effectiveMode: "auto",
      overrideExpired,
      overrideUntilFormatted: null,
      istDayIndex: dayIndex,
    };
  }

  const openMinutes = toMinutes(todayHour.open_time);
  const closeMinutes = toMinutes(todayHour.close_time);
  const breakStartMin = hasBreakToday ? toMinutes(todayHour.break_start) : 0;
  const breakEndMin = hasBreakToday ? toMinutes(todayHour.break_end) : 0;

  if (minutesSinceMidnight < openMinutes) {
    return {
      state: "closed",
      isOpen: false,
      label: "Closed",
      reason: `Opens ${formatTime12Hour(todayHour.open_time)} today`,
      todayTimingText,
      todayBreakText,
      effectiveMode: "auto",
      overrideExpired,
      overrideUntilFormatted: null,
      istDayIndex: dayIndex,
    };
  }

  if (
    hasBreakToday &&
    minutesSinceMidnight >= breakStartMin &&
    minutesSinceMidnight < breakEndMin
  ) {
    return {
      state: "break",
      isOpen: false,
      label: "On Break",
      reason: `Reopens ${formatTime12Hour(todayHour.break_end)}`,
      todayTimingText,
      todayBreakText,
      effectiveMode: "auto",
      overrideExpired,
      overrideUntilFormatted: null,
      istDayIndex: dayIndex,
    };
  }

  if (minutesSinceMidnight >= openMinutes && minutesSinceMidnight < closeMinutes) {
    const reason =
      hasBreakToday && minutesSinceMidnight < breakStartMin
        ? `${todayBreakText} · Closes ${formatTime12Hour(todayHour.close_time)}`
        : `Closes ${formatTime12Hour(todayHour.close_time)}`;

    return {
      state: "open",
      isOpen: true,
      label: "Open Now",
      reason,
      todayTimingText,
      todayBreakText,
      effectiveMode: "auto",
      overrideExpired,
      overrideUntilFormatted: null,
      istDayIndex: dayIndex,
    };
  }

  // After closing
  const nextOpen = findNextOpenText(weeklyHours, dayIndex);
  return {
    state: "closed",
    isOpen: false,
    label: "Closed",
    reason: `Opens ${nextOpen}`,
    todayTimingText,
    todayBreakText,
    effectiveMode: "auto",
    overrideExpired,
    overrideUntilFormatted: null,
    istDayIndex: dayIndex,
  };
}

export function buildWhatsAppUrl(whatsappNumber: string, text: string): string {
  const cleaned = whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(text)}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
