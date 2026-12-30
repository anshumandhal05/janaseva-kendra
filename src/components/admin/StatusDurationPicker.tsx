"use client";

import { getEndOfTodayISTIso } from "@/lib/kendra-status";
import type { StatusOverrideScope } from "@/types/database";

interface StatusDurationPickerProps {
  scope: StatusOverrideScope;
  onScopeChange: (scope: StatusOverrideScope) => void;
  customDateTime: string;
  onCustomDateTimeChange: (value: string) => void;
  allowUntilLogout?: boolean;
}

export function resolveOverrideUntil(
  scope: StatusOverrideScope,
  customDateTime: string
): { until: string | null; error?: string } {
  if (scope === "indefinite" || scope === "until_logout") {
    return { until: null };
  }
  if (scope === "today") {
    return { until: getEndOfTodayISTIso() };
  }
  if (scope === "until_datetime") {
    if (!customDateTime) {
      return { until: null, error: "Please select an expiry date and time." };
    }
    // Interpret datetime-local in IST (+05:30)
    const parsed = new Date(`${customDateTime}:00+05:30`);
    if (Number.isNaN(parsed.getTime()) || parsed.getTime() <= Date.now()) {
      return {
        until: null,
        error: "Expiry date & time must be in the future (IST).",
      };
    }
    return { until: parsed.toISOString() };
  }
  return { until: null };
}

export function StatusDurationPicker({
  scope,
  onScopeChange,
  customDateTime,
  onCustomDateTimeChange,
  allowUntilLogout = false,
}: StatusDurationPickerProps) {
  const options: { value: StatusOverrideScope; label: string }[] = [
    ...(allowUntilLogout
      ? [
          {
            value: "until_logout" as const,
            label: "Until I log out or change it",
          },
        ]
      : []),
    { value: "today", label: "For today only" },
    { value: "indefinite", label: "Until I change it" },
    { value: "until_datetime", label: "Until selected date & time" },
  ];

  return (
    <div className="mt-3 rounded-xl border border-[#DCE8E3] bg-[#F7FBF9] p-3.5 space-y-2.5">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6B72]">
        Duration
      </p>
      <div className="space-y-1.5">
        {options.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-2.5 min-h-[38px] text-sm text-[#102A33] cursor-pointer"
          >
            <input
              type="radio"
              name="override-duration"
              value={opt.value}
              checked={scope === opt.value}
              onChange={() => onScopeChange(opt.value)}
              className="h-4 w-4 text-[#008C7A] focus:ring-[#008C7A]"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      {scope === "until_logout" && (
        <p className="text-xs text-[#5B6B72] leading-snug">
          Closing the browser tab without logging out keeps Force Open active until you log out or change it.
        </p>
      )}

      {scope === "until_datetime" && (
        <div>
          <label className="block text-xs font-medium text-[#5B6B72] mb-1">
            Expiry Date & Time (IST)
          </label>
          <input
            type="datetime-local"
            value={customDateTime}
            onChange={(e) => onCustomDateTimeChange(e.target.value)}
            className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
          />
        </div>
      )}
    </div>
  );
}
