"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, Power } from "lucide-react";
import { computeKendraStatus } from "@/lib/kendra-status";
import { updateStatusModeAction } from "@/app/admin/actions";
import { useToast } from "@/components/ui/ToastProvider";
import type {
  SiteSettings,
  StatusOverride,
  StatusOverrideScope,
  WeeklyHour,
} from "@/types/database";
import {
  resolveOverrideUntil,
  StatusDurationPicker,
} from "./StatusDurationPicker";

interface StatusControlCardProps {
  settings: SiteSettings;
  weeklyHours: WeeklyHour[];
}

export function StatusControlCard({
  settings,
  weeklyHours,
}: StatusControlCardProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const status = computeKendraStatus(settings, weeklyHours);

  const [pendingMode, setPendingMode] = useState<StatusOverride | null>(null);
  const [scope, setScope] = useState<StatusOverrideScope>("today");
  const [customDateTime, setCustomDateTime] = useState("");
  const [closedReason, setClosedReason] = useState(
    settings.closed_reason || ""
  );
  const [saving, setSaving] = useState(false);

  const applyMode = async (
    targetMode: StatusOverride,
    targetScope: StatusOverrideScope,
    targetUntil: string | null,
    reason: string
  ) => {
    setSaving(true);
    const res = await updateStatusModeAction({
      status_override: targetMode,
      status_override_scope: targetMode === "auto" ? "indefinite" : targetScope,
      status_override_until: targetMode === "auto" ? null : targetUntil,
      closed_reason: targetMode === "force_closed" ? reason : "",
    });
    setSaving(false);

    if (res.error) {
      showToast(res.error, "error");
      return;
    }

    setPendingMode(null);
    showToast(
      targetMode === "auto"
        ? "Returned to usual timing"
        : targetMode === "force_open"
          ? "Status updated to Force Open"
          : "Status updated to Force Closed",
      "success"
    );
    router.refresh();
  };

  const handleConfirmOverride = async () => {
    if (!pendingMode || pendingMode === "auto") return;
    const resolved = resolveOverrideUntil(scope, customDateTime);
    if (resolved.error) {
      showToast(resolved.error, "error");
      return;
    }
    await applyMode(pendingMode, scope, resolved.until, closedReason);
  };

  const badgeStyle =
    status.state === "open"
      ? "bg-[#EAF7EE] text-[#14532D] border-[#35B558]/40"
      : status.state === "break"
        ? "bg-[#FFF1E6] text-[#9A3412] border-[#F58220]/40"
        : "bg-slate-100 text-[#102A33] border-slate-300";

  const modeLabel =
    status.effectiveMode === "force_open"
      ? "Force Open"
      : status.effectiveMode === "force_closed"
        ? "Force Closed"
        : "Usual Timing (Auto)";

  return (
    <div className="rounded-2xl border border-[#DCE8E3] bg-white p-5 sm:p-6 space-y-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DCE8E3] pb-4">
        <div className="flex items-center gap-2.5">
          <Power className="h-5 w-5 text-[#008C7A] shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#073B4C]">
              Live Website Status Control
            </h2>
            <p className="text-xs text-[#5B6B72]">
              Current mode: <strong className="text-[#073B4C]">{modeLabel}</strong>
              {status.overrideUntilFormatted
                ? ` · Expires ${status.overrideUntilFormatted}`
                : status.effectiveMode === "force_open" &&
                    settings.status_override_scope === "until_logout"
                  ? " · Until logout"
                  : ""}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <span className="text-xs text-[#5B6B72]">Public sees:</span>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${badgeStyle}`}
          >
            {status.label}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#5B6B72]">
        <span className="inline-flex items-center gap-1.5 text-[#102A33] font-medium">
          <Clock className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
          <span>{status.todayTimingText}</span>
        </span>
        {status.todayBreakText && (
          <span className="text-[#9A3412] font-medium">
            {status.todayBreakText}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          disabled={saving}
          onClick={() => applyMode("auto", "indefinite", null, "")}
          className={`rounded-xl px-4 min-h-[44px] text-sm font-semibold border transition-colors ${
            status.effectiveMode === "auto"
              ? "bg-[#073B4C] text-white border-[#073B4C]"
              : "bg-white text-[#073B4C] border-[#DCE8E3] hover:bg-[#E8F5F1]"
          }`}
        >
          Use usual timing
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => {
            setPendingMode("force_open");
            setScope("today");
          }}
          className={`rounded-xl px-4 min-h-[44px] text-sm font-semibold border transition-colors ${
            status.effectiveMode === "force_open" || pendingMode === "force_open"
              ? "bg-[#35B558] text-white border-[#35B558]"
              : "bg-[#EAF7EE] text-[#14532D] border-[#35B558]/40 hover:bg-[#35B558]/20"
          }`}
        >
          Force open
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => {
            setPendingMode("force_closed");
            setScope("today");
          }}
          className={`rounded-xl px-4 min-h-[44px] text-sm font-semibold border transition-colors ${
            status.effectiveMode === "force_closed" ||
            pendingMode === "force_closed"
              ? "bg-[#F58220] text-white border-[#F58220]"
              : "bg-[#FFF1E6] text-[#9A3412] border-[#F58220]/40 hover:bg-[#F58220]/20"
          }`}
        >
          Force close
        </button>
      </div>

      {pendingMode && (
        <div className="rounded-xl border border-[#DCE8E3] bg-[#F7FBF9] p-4 space-y-3">
          <p className="text-sm font-bold text-[#073B4C]">
            Configure{" "}
            {pendingMode === "force_open" ? "Force Open" : "Force Close"}
          </p>
          <StatusDurationPicker
            scope={scope}
            onScopeChange={setScope}
            customDateTime={customDateTime}
            onCustomDateTimeChange={setCustomDateTime}
            allowUntilLogout={pendingMode === "force_open"}
          />
          {pendingMode === "force_closed" && (
            <div>
              <label className="block text-xs font-medium text-[#5B6B72] mb-1">
                Closed Reason (optional)
              </label>
              <input
                type="text"
                value={closedReason}
                onChange={(e) => setClosedReason(e.target.value)}
                placeholder="e.g. Closed for urgent work"
                className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
            </div>
          )}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
            <button
              type="button"
              disabled={saving}
              onClick={() => setPendingMode(null)}
              className="rounded-xl border border-[#DCE8E3] bg-white px-4 min-h-[44px] text-sm font-semibold text-[#073B4C]"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleConfirmOverride}
              className="rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Apply Status"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
