"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, Copy, Save, Settings } from "lucide-react";
import { siteSettingsSchema, weeklyHoursSchema } from "@/lib/validations";
import {
  updateSiteSettingsAction,
  updateWeeklyHoursAction,
} from "@/app/admin/actions";
import { useToast } from "@/components/ui/ToastProvider";
import type { SiteSettings, WeeklyHour } from "@/types/database";
import { StatusControlCard } from "./StatusControlCard";

interface SettingsManagerProps {
  initialSettings: SiteSettings;
  initialHours: WeeklyHour[];
}

export function SettingsManager({
  initialSettings,
  initialHours,
}: SettingsManagerProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const [kendraName, setKendraName] = useState(initialSettings.kendra_name);
  const [tagline, setTagline] = useState(initialSettings.tagline);
  const [place, setPlace] = useState(initialSettings.place);
  const [address, setAddress] = useState(initialSettings.address);
  const [phone, setPhone] = useState(initialSettings.phone);
  const [whatsappNumber, setWhatsappNumber] = useState(
    initialSettings.whatsapp_number
  );
  const [email, setEmail] = useState(initialSettings.email);
  const [googleMapsLink, setGoogleMapsLink] = useState(
    initialSettings.google_maps_link
  );
  const [noticeText, setNoticeText] = useState(initialSettings.notice_text);
  const [noticeVisible, setNoticeVisible] = useState(
    initialSettings.notice_visible
  );

  const [hours, setHours] = useState(() =>
    [...initialHours].sort((a, b) => {
      const orderA = a.day_of_week === 0 ? 7 : a.day_of_week;
      const orderB = b.day_of_week === 0 ? 7 : b.day_of_week;
      return orderA - orderB;
    })
  );

  const [settingsErrors, setSettingsErrors] = useState<Record<string, string>>({});
  const [hoursError, setHoursError] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingHours, setSavingHours] = useState(false);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsErrors({});

    const payload = {
      kendra_name: kendraName,
      tagline,
      place,
      address,
      phone,
      whatsapp_number: whatsappNumber,
      email,
      google_maps_link: googleMapsLink,
      notice_text: noticeText,
      notice_visible: noticeVisible,
      status_override: initialSettings.status_override,
      status_override_until: initialSettings.status_override_until,
      status_override_scope: initialSettings.status_override_scope,
      closed_reason: initialSettings.closed_reason,
    };

    const parsed = siteSettingsSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!errs[key]) errs[key] = issue.message;
      }
      setSettingsErrors(errs);
      return;
    }

    setSavingSettings(true);
    const res = await updateSiteSettingsAction(parsed.data);
    setSavingSettings(false);

    if (res.error) {
      showToast(res.error, "error");
    } else {
      showToast("Site settings saved", "success");
      router.refresh();
    }
  };

  const updateHourRow = (
    dayOfWeek: number,
    patch: Partial<
      Pick<
        WeeklyHour,
        | "open_time"
        | "close_time"
        | "is_holiday"
        | "break_enabled"
        | "break_start"
        | "break_end"
        | "break_label"
      >
    >
  ) => {
    setHoursError("");
    setHours((prev) =>
      prev.map((h) => (h.day_of_week === dayOfWeek ? { ...h, ...patch } : h))
    );
  };

  const handleCopyMondayToWeekdays = () => {
    const monday = hours.find((h) => h.day_of_week === 1);
    if (!monday) return;
    setHoursError("");
    setHours((prev) =>
      prev.map((h) =>
        h.day_of_week >= 2 && h.day_of_week <= 5
          ? {
              ...h,
              is_holiday: monday.is_holiday,
              open_time: monday.open_time,
              close_time: monday.close_time,
              break_enabled: monday.break_enabled,
              break_start: monday.break_start,
              break_end: monday.break_end,
              break_label: monday.break_label,
            }
          : h
      )
    );
    showToast("Copied Monday timing & break to Tue–Fri. Click Save to apply.", "success");
  };

  const handleSaveHours = async (e: React.FormEvent) => {
    e.preventDefault();
    setHoursError("");

    const mapped = hours.map((h) => ({
      day_of_week: h.day_of_week,
      day_name: h.day_name,
      open_time: h.open_time,
      close_time: h.close_time,
      is_holiday: h.is_holiday,
      break_enabled: h.break_enabled,
      break_start: h.break_start,
      break_end: h.break_end,
      break_label: h.break_label || "Break",
    }));

    const parsed = weeklyHoursSchema.safeParse({ hours: mapped });
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || "Invalid weekly hours";
      setHoursError(msg);
      showToast(msg, "error");
      return;
    }

    setSavingHours(true);
    const res = await updateWeeklyHoursAction(parsed.data.hours);
    setSavingHours(false);

    if (res.error) {
      setHoursError(res.error);
      showToast(res.error, "error");
    } else {
      showToast("Weekly timings & break times saved", "success");
      router.refresh();
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#073B4C]">
          Settings & Opening Hours
        </h1>
        <p className="text-sm text-[#5B6B72] mt-0.5">
          Manage live status mode, kendra contact details, notice banner, and weekly timings with break times.
        </p>
      </div>

      {/* Live Status Control Card */}
      <StatusControlCard settings={initialSettings} weeklyHours={hours} />

      {/* Weekly Opening Hours & Break Times */}
      <form
        onSubmit={handleSaveHours}
        className="rounded-2xl border border-[#DCE8E3] bg-white p-4 sm:p-6 space-y-5 shadow-xs"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DCE8E3] pb-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#008C7A] shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-bold text-[#073B4C]">
                Weekly Timings & Break Times (IST)
              </h2>
              <p className="text-xs text-[#5B6B72]">
                Set opening hours and optional break time for each day.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyMondayToWeekdays}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE8E3] bg-[#F7FBF9] px-3.5 min-h-[40px] text-xs font-semibold text-[#073B4C] hover:bg-[#E8F5F1] transition-colors shrink-0"
          >
            <Copy className="h-3.5 w-3.5 text-[#008C7A]" aria-hidden="true" />
            <span>Copy Monday to Tue–Fri</span>
          </button>
        </div>

        {hoursError && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
          >
            {hoursError}
          </div>
        )}

        <div className="space-y-3">
          {hours.map((day) => (
            <div
              key={day.day_of_week}
              className={`rounded-xl border p-4 space-y-3 ${
                day.is_holiday
                  ? "border-[#DCE8E3] bg-[#F7FBF9]/70"
                  : "border-[#DCE8E3] bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-bold text-base text-[#073B4C]">
                  {day.day_name}
                </span>

                <label className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#102A33] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={day.is_holiday}
                    onChange={(e) =>
                      updateHourRow(day.day_of_week, {
                        is_holiday: e.target.checked,
                      })
                    }
                    className="h-5 w-5 rounded border-[#DCE8E3] text-[#F58220] focus:ring-[#F58220]"
                  />
                  <span>Closed / Weekly Holiday</span>
                </label>
              </div>

              {!day.is_holiday && (
                <div className="space-y-3 pt-1 border-t border-[#DCE8E3]/70">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#5B6B72] mb-1">
                        Opening Time
                      </label>
                      <input
                        type="time"
                        value={day.open_time}
                        onChange={(e) =>
                          updateHourRow(day.day_of_week, {
                            open_time: e.target.value,
                          })
                        }
                        aria-label={`${day.day_name} open time`}
                        className="w-full rounded-xl border border-[#DCE8E3] px-3 min-h-[44px] text-base sm:text-sm text-[#102A33]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5B6B72] mb-1">
                        Closing Time
                      </label>
                      <input
                        type="time"
                        value={day.close_time}
                        onChange={(e) =>
                          updateHourRow(day.day_of_week, {
                            close_time: e.target.value,
                          })
                        }
                        aria-label={`${day.day_name} close time`}
                        className="w-full rounded-xl border border-[#DCE8E3] px-3 min-h-[44px] text-base sm:text-sm text-[#102A33]"
                      />
                    </div>
                  </div>

                  {/* Break Time Controls */}
                  <div className="rounded-xl bg-[#F7FBF9] border border-[#DCE8E3] p-3 space-y-2.5">
                    <label className="inline-flex items-center gap-2.5 min-h-[36px] text-sm font-medium text-[#073B4C] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={day.break_enabled}
                        onChange={(e) =>
                          updateHourRow(day.day_of_week, {
                            break_enabled: e.target.checked,
                          })
                        }
                        className="h-4 w-4 rounded border-[#DCE8E3] text-[#F58220] focus:ring-[#F58220]"
                      />
                      <span>Enable Break Time</span>
                    </label>

                    {day.break_enabled && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div>
                          <label className="block text-xs font-medium text-[#5B6B72] mb-1">
                            Break Start
                          </label>
                          <input
                            type="time"
                            value={day.break_start}
                            onChange={(e) =>
                              updateHourRow(day.day_of_week, {
                                break_start: e.target.value,
                              })
                            }
                            aria-label={`${day.day_name} break start`}
                            className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3 min-h-[44px] text-base sm:text-sm text-[#102A33]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#5B6B72] mb-1">
                            Break End
                          </label>
                          <input
                            type="time"
                            value={day.break_end}
                            onChange={(e) =>
                              updateHourRow(day.day_of_week, {
                                break_end: e.target.value,
                              })
                            }
                            aria-label={`${day.day_name} break end`}
                            className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3 min-h-[44px] text-base sm:text-sm text-[#102A33]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#5B6B72] mb-1">
                            Label (optional)
                          </label>
                          <input
                            type="text"
                            value={day.break_label}
                            onChange={(e) =>
                              updateHourRow(day.day_of_week, {
                                break_label: e.target.value,
                              })
                            }
                            placeholder="Break / Lunch Break"
                            className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3 min-h-[44px] text-base sm:text-sm text-[#102A33]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={savingHours}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-60 transition-colors"
          >
            <Save className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{savingHours ? "Saving..." : "Save Weekly Timings"}</span>
          </button>
        </div>
      </form>

      {/* Site Settings & Notice */}
      <form
        onSubmit={handleSaveSettings}
        className="rounded-2xl border border-[#DCE8E3] bg-white p-4 sm:p-6 space-y-5 sm:space-y-6 shadow-xs"
        noValidate
      >
        <div className="flex items-center gap-2 border-b border-[#DCE8E3] pb-4">
          <Settings className="h-5 w-5 text-[#008C7A] shrink-0" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#073B4C]">
            Kendra Information & Notice
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#102A33] mb-1.5">
              Kendra Name
            </label>
            <input
              type="text"
              value={kendraName}
              onChange={(e) => setKendraName(e.target.value)}
              className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
            {settingsErrors.kendra_name && (
              <p className="mt-1 text-xs text-red-600">
                {settingsErrors.kendra_name}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#102A33] mb-1.5">
              Place / City
            </label>
            <input
              type="text"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
            {settingsErrors.place && (
              <p className="mt-1 text-xs text-red-600">{settingsErrors.place}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#102A33] mb-1.5">
            Tagline
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
          />
          {settingsErrors.tagline && (
            <p className="mt-1 text-xs text-red-600">{settingsErrors.tagline}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[#102A33] mb-1.5">
            Full Address
          </label>
          <textarea
            rows={2}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-xl border border-[#DCE8E3] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
          />
          {settingsErrors.address && (
            <p className="mt-1 text-xs text-red-600">{settingsErrors.address}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#102A33] mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
            {settingsErrors.phone && (
              <p className="mt-1 text-xs text-red-600">{settingsErrors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#102A33] mb-1.5">
              WhatsApp (digits + country code)
            </label>
            <input
              type="tel"
              inputMode="numeric"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="919876543210"
              className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
            {settingsErrors.whatsapp_number && (
              <p className="mt-1 text-xs text-red-600">
                {settingsErrors.whatsapp_number}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#102A33] mb-1.5">
              Email
            </label>
            <input
              type="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
            {settingsErrors.email && (
              <p className="mt-1 text-xs text-red-600">{settingsErrors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#102A33] mb-1.5">
              Google Maps Link
            </label>
            <input
              type="url"
              inputMode="url"
              value={googleMapsLink}
              onChange={(e) => setGoogleMapsLink(e.target.value)}
              className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
            {settingsErrors.google_maps_link && (
              <p className="mt-1 text-xs text-red-600">
                {settingsErrors.google_maps_link}
              </p>
            )}
          </div>
        </div>

        {/* Notice Banner */}
        <div className="rounded-xl bg-[#FFF1E6] border border-[#F58220]/35 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label className="text-sm font-semibold text-[#9A3412]">
              Top Notice Banner
            </label>
            <label className="inline-flex items-center gap-2.5 min-h-[40px] text-sm font-medium text-[#102A33] cursor-pointer">
              <input
                type="checkbox"
                checked={noticeVisible}
                onChange={(e) => setNoticeVisible(e.target.checked)}
                className="h-5 w-5 rounded border-[#F58220]/40 text-[#008C7A] focus:ring-[#008C7A]"
              />
              <span>Show notice on public site</span>
            </label>
          </div>
          <input
            type="text"
            value={noticeText}
            onChange={(e) => setNoticeText(e.target.value)}
            placeholder="e.g. Closed on 26th Jan for Republic Day"
            className="w-full rounded-xl border border-[#F58220]/40 bg-white px-3.5 min-h-[44px] text-base sm:text-sm focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingSettings}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-60 transition-colors"
          >
            <Save className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{savingSettings ? "Saving..." : "Save Site Settings"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
