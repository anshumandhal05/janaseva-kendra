"use client";

import { useEffect, useState } from "react";
import { computeKendraStatus } from "@/lib/kendra-status";
import type { SiteSettings, WeeklyHour } from "@/types/database";

interface LiveStatusBadgeProps {
  settings: Pick<
    SiteSettings,
    "status_override" | "status_override_until" | "status_override_scope" | "closed_reason"
  >;
  weeklyHours: WeeklyHour[];
  showReason?: boolean;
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
  const status = computeKendraStatus(settings, weeklyHours);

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
