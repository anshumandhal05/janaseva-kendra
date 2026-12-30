"use client";

import { CalendarClock } from "lucide-react";
import { formatTime12Hour } from "@/lib/kendra-status";
import { getCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SiteSettings, WeeklyHour } from "@/types/database";
import { useLocalizedKendraStatus } from "./LiveStatusBadge";

interface OpeningHoursSectionProps {
  settings: SiteSettings;
  weeklyHours: WeeklyHour[];
}

export function OpeningHoursSection({
  settings,
  weeklyHours,
}: OpeningHoursSectionProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const status = useLocalizedKendraStatus(settings, weeklyHours);

  const orderedHours = [...weeklyHours].sort((a, b) => {
    const orderA = a.day_of_week === 0 ? 7 : a.day_of_week;
    const orderB = b.day_of_week === 0 ? 7 : b.day_of_week;
    return orderA - orderB;
  });

  return (
    <section id="hours" className="py-12 sm:py-16 bg-white border-y border-[#DCE8E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F5F1] border border-[#008C7A]/25 px-3 py-1 text-xs font-semibold text-[#073B4C]">
              <CalendarClock className="h-3.5 w-3.5 text-[#008C7A]" aria-hidden="true" />
              <span>IST (Asia/Kolkata)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#073B4C]">
              {copy.hours.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5B6B72] leading-relaxed">
              {copy.hours.subtitle}
            </p>
            {status.effectiveMode !== "auto" && (
              <div className="rounded-xl bg-[#FFF1E6] border border-[#F58220]/35 p-4 text-sm text-[#102A33]">
                <strong className="text-[#9A3412]">{copy.status.currentOverride}</strong>{" "}
                {status.reason}
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE8E3] overflow-hidden bg-white shadow-xs">
              <ul className="divide-y divide-[#DCE8E3]">
                {orderedHours.map((day) => {
                  const isToday = day.day_of_week === status.istDayIndex;
                  const localizedDay =
                    copy.status.weekdays[day.day_name] || day.day_name;
                  return (
                    <li
                      key={day.day_of_week}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 px-4 sm:px-5 py-3.5 text-sm ${
                        isToday ? "bg-[#E8F5F1]/70 font-semibold" : "bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#073B4C]">{localizedDay}</span>
                        {isToday && (
                          <span className="rounded-full bg-[#35B558] text-white px-2.5 py-0.5 text-[11px] font-semibold">
                            {copy.hours.todayBadge}
                          </span>
                        )}
                      </div>
                      <div className="text-left sm:text-right">
                        {day.is_holiday ? (
                          <span className="inline-flex rounded-full bg-[#FFF1E6] border border-[#F58220]/35 px-2.5 py-0.5 text-xs font-medium text-[#9A3412]">
                            {copy.hours.holiday}
                          </span>
                        ) : (
                          <div className="space-y-0.5">
                            <span className="block text-[#102A33]">
                              {formatTime12Hour(day.open_time)} –{" "}
                              {formatTime12Hour(day.close_time)}
                            </span>
                            {day.break_enabled && (
                              <span className="block text-xs font-medium text-[#9A3412]">
                                {day.break_label || "Break"}{" "}
                                {formatTime12Hour(day.break_start)} –{" "}
                                {formatTime12Hour(day.break_end)}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
