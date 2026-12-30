"use client";

import { useState } from "react";
import { AlertCircle, Clock, LogOut } from "lucide-react";
import { computeKendraStatus, getTodayModalSummary } from "@/lib/kendra-status";
import { logoutWithStatusAction } from "@/app/admin/actions";
import type {
  SiteSettings,
  StatusOverrideScope,
  WeeklyHour,
} from "@/types/database";
import {
  resolveOverrideUntil,
  StatusDurationPicker,
} from "./StatusDurationPicker";

interface LogoutStatusModalProps {
  settings: SiteSettings;
  weeklyHours: WeeklyHour[];
  onClose: () => void;
}

export function LogoutStatusModal({
  settings,
  weeklyHours,
  onClose,
}: LogoutStatusModalProps) {
  const currentStatus = computeKendraStatus(settings, weeklyHours);
  const todaySummary = getTodayModalSummary(weeklyHours);

  const [choice, setChoice] = useState<"auto" | "force_closed">("auto");
  const [scope, setScope] = useState<StatusOverrideScope>("today");
  const [customDateTime, setCustomDateTime] = useState("");
  const [closedReason, setClosedReason] = useState(
    settings.closed_reason || ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogout = async () => {
    setErrorMsg("");

    let until: string | null = null;
    if (choice === "force_closed") {
      const resolved = resolveOverrideUntil(scope, customDateTime);
      if (resolved.error) {
        setErrorMsg(resolved.error);
        return;
      }
      until = resolved.until;
    }

    setSubmitting(true);
    const res = await logoutWithStatusAction({
      status_override: choice,
      status_override_scope: choice === "auto" ? "indefinite" : scope,
      status_override_until: until,
      closed_reason: choice === "force_closed" ? closedReason : "",
    });

    if (res?.error) {
      setErrorMsg(res.error);
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-status-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#073B4C]/65 backdrop-blur-xs p-0 sm:p-4"
    >
      <div className="bg-white rounded-t-2xl sm:rounded-2xl border border-[#DCE8E3] shadow-xl max-w-lg w-full max-h-[92dvh] flex flex-col overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[#DCE8E3] bg-[#F7FBF9]">
          <h2
            id="logout-status-title"
            className="text-lg font-bold text-[#073B4C]"
          >
            Before you log out
          </h2>
          <p className="text-xs sm:text-sm text-[#5B6B72] mt-1">
            Current public status:{" "}
            <strong className="text-[#073B4C]">{currentStatus.label}</strong>
          </p>
          <div className="flex items-center gap-2 text-xs text-[#5B6B72] mt-1">
            <Clock className="h-3.5 w-3.5 text-[#008C7A] shrink-0" aria-hidden="true" />
            <span>{todaySummary}</span>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {currentStatus.effectiveMode === "force_open" && (
            <div className="rounded-xl bg-[#FFF1E6] border border-[#F58220]/40 p-3.5 text-xs sm:text-sm text-[#102A33] flex items-start gap-2.5">
              <AlertCircle
                className="h-4 w-4 text-[#F58220] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong>Force Open</strong> is currently active. Choosing{" "}
                <strong>Return to regular timing</strong> will end Force Open.
              </span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
            >
              {errorMsg}
            </div>
          )}

          <div className="space-y-3">
            <label
              className={`block rounded-xl border p-4 cursor-pointer transition-colors ${
                choice === "auto"
                  ? "border-[#008C7A] bg-[#E8F5F1]/60"
                  : "border-[#DCE8E3] bg-white hover:bg-[#F7FBF9]"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="logout-status-choice"
                  checked={choice === "auto"}
                  onChange={() => setChoice("auto")}
                  className="mt-1 h-4 w-4 text-[#008C7A] focus:ring-[#008C7A]"
                />
                <div>
                  <span className="block font-bold text-sm text-[#073B4C]">
                    Return to regular timing
                  </span>
                  <span className="block text-xs text-[#5B6B72] mt-0.5 leading-relaxed">
                    After logout, Open, break and closed status will follow the usual timing automatically.
                  </span>
                </div>
              </div>
            </label>

            <div
              className={`rounded-xl border p-4 transition-colors ${
                choice === "force_closed"
                  ? "border-[#F58220] bg-[#FFF1E6]/40"
                  : "border-[#DCE8E3] bg-white hover:bg-[#F7FBF9]"
              }`}
            >
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="logout-status-choice"
                  checked={choice === "force_closed"}
                  onChange={() => setChoice("force_closed")}
                  className="mt-1 h-4 w-4 text-[#F58220] focus:ring-[#F58220]"
                />
                <div>
                  <span className="block font-bold text-sm text-[#073B4C]">
                    Force close
                  </span>
                  <span className="block text-xs text-[#5B6B72] mt-0.5 leading-relaxed">
                    Show Closed after logout, even if regular timing says open.
                  </span>
                </div>
              </label>

              {choice === "force_closed" && (
                <>
                  <StatusDurationPicker
                    scope={scope}
                    onScopeChange={setScope}
                    customDateTime={customDateTime}
                    onCustomDateTimeChange={setCustomDateTime}
                  />
                  <div className="mt-3">
                    <label className="block text-xs font-medium text-[#5B6B72] mb-1">
                      Closed Reason (optional)
                    </label>
                    <input
                      type="text"
                      value={closedReason}
                      onChange={(e) => setClosedReason(e.target.value)}
                      placeholder="e.g. Closed for personal work"
                      className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-3.5 border-t border-[#DCE8E3] bg-white flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 shrink-0">
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            className="w-full sm:w-auto rounded-xl border border-[#DCE8E3] px-4 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:bg-[#F7FBF9] disabled:opacity-50"
          >
            Cancel (Stay logged in)
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={handleLogout}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-60"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submitting ? "Logging out..." : "Logout with selected status"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
