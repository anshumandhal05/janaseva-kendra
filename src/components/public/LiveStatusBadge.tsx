"use client";

import { useEffect, useState } from "react";
import { computeKendraStatus, formatTime12Hour } from "@/lib/kendra-status";
import { getCopy, getLocalizedSettings } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SiteSettings, WeeklyHour } from "@/types/database";

interface LiveStatusBadgeProps {
  settings: SiteSettings;
  weeklyHours: WeeklyHour[];
  showReason?: boolean;
}

export function useLocalizedKendraStatus(
  settings: SiteSettings,
  weeklyHours: WeeklyHour[]
) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const localizedSettings = getLocalizedSettings(settings, locale);
  const status = computeKendraStatus(localizedSettings, weeklyHours);

  const label =
    status.state === "open"
      ? copy.status.openNow
      : status.state === "break"
        ? copy.status.onBreak
        : copy.status.closed;

  const todayHour = weeklyHours.find((h) => h.day_of_week === status.istDayIndex);
  const dayLabel = todayHour
    ? copy.status.weekdays[todayHour.day_name] || todayHour.day_name
    : "";

  const todayTimingText = todayHour
    ? todayHour.is_holiday
      ? `${dayLabel}: ${copy.status.weeklyHoliday}`
      : `${dayLabel}: ${formatTime12Hour(todayHour.open_time)} – ${formatTime12Hour(todayHour.close_time)}`
    : copy.status.timingsNotConfigured;

  const todayBreakText =
    todayHour && !todayHour.is_holiday && todayHour.break_enabled
      ? `${todayHour.break_label || "Break"} ${formatTime12Hour(todayHour.break_start)} – ${formatTime12Hour(todayHour.break_end)}`
      : null;

  let reason = status.reason;
  if (locale !== "en") {
    if (status.effectiveMode === "force_closed") {
      reason =
        localizedSettings.closed_reason?.trim() ||
        (status.overrideUntilFormatted
          ? `${copy.status.closedUntil} ${status.overrideUntilFormatted}`
          : copy.status.closed);
    } else if (status.effectiveMode === "force_open") {
      reason = status.overrideUntilFormatted
        ? `${copy.status.openUntil} ${status.overrideUntilFormatted}`
        : copy.status.forceOpenHint;
    } else if (status.state === "break" && todayHour) {
      reason = `${copy.status.reopens} ${formatTime12Hour(todayHour.break_end)}`;
    } else if (status.state === "open" && todayHour) {
      reason = `${copy.status.closes} ${formatTime12Hour(todayHour.close_time)}`;
    } else if (todayHour?.is_holiday) {
      reason = copy.status.weeklyHoliday;
    } else if (status.reason.includes("today") && todayHour) {
      reason = `${copy.status.opens} ${formatTime12Hour(todayHour.open_time)} ${copy.status.today}`;
    } else {
      reason = `${copy.status.opens} ${copy.status.nextWorkingDay}`;
    }
  }

  return {
    ...status,
    label,
    reason,
    todayTimingText,
    todayBreakText,
  };
}

export function LiveStatusBadge({
  settings,
  weeklyHours,
  showReason = false,
}: LiveStatusBadgeProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  void tick;
  const status = useLocalizedKendraStatus(settings, weeklyHours);

  const badgeStyle =
    status.state === "open"
      ? "bg-[#EAF7EE] text-[#14532D] border-[#35B558]/40"
      : status.state === "break"
        ? "bg-[#FFF1E6] text-[#9A3412] border-[#F58220]/40"
        : "bg-slate-100 text-[#102A33] border-slate-300";

  const dotStyle =
    status.state === "open"
      ? "bg-[#35B558] animate-pulse"
      : status.state === "break"
        ? "bg-[#F58220]"
        : "bg-slate-500";

  return (
    <div className="inline-flex flex-col items-start gap-0.5">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border whitespace-nowrap ${badgeStyle}`}
      >
        <span className={`h-2 w-2 rounded-full ${dotStyle}`} aria-hidden="true" />
        {status.label}
      </span>
      {showReason && (
        <span className="text-xs text-[#5B6B72] leading-snug">{status.reason}</span>
      )}
    </div>
  );
}
