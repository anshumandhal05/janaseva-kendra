"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { computeKendraStatus, getTodayModalSummary } from "@/lib/kendra-status";
import { updateStatusModeAction } from "@/app/admin/actions";
import { useToast } from "@/components/ui/ToastProvider";
import type {
  SiteSettings,
  StatusOverrideScope,
  WeeklyHour,
} from "@/types/database";
import {
  resolveOverrideUntil,
  StatusDurationPicker,
} from "./StatusDurationPicker";

interface LoginStatusModalProps {
  settings: SiteSettings;
  weeklyHours: WeeklyHour[];
  onDone: () => void;
}

export function LoginStatusModal({
  settings,
  weeklyHours,
  onDone,
}: LoginStatusModalProps) {
  const router = useRouter();
  const { showToast } = useToast();

  const currentStatus = computeKendraStatus(settings, weeklyHours);
  const todaySummary = getTodayModalSummary(weeklyHours);

  const [choice, setChoice] = useState<"auto" | "force_open">("auto");
  const [scope, setScope] = useState<StatusOverrideScope>("until_logout");
  const [customDateTime, setCustomDateTime] = useState("");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleContinue = async () => {
    setErrorMsg("");

    let until: string | null = null;
    if (choice === "force_open") {
      const resolved = resolveOverrideUntil(scope, customDateTime);
      if (resolved.error) {
        setErrorMsg(resolved.error);
        return;
      }
      until = resolved.until;
    }

    setSaving(true);
    const res = await updateStatusModeAction({
      status_override: choice,
      status_override_scope: choice === "auto" ? "indefinite" : scope,
      status_override_until: until,
      closed_reason: "",
    });
    setSaving(false);

    if (res.error) {
      setErrorMsg(res.error);
      return;
    }

    showToast(
      choice === "force_open"
        ? "Website set to Force Open"
        : "Website set to usual timing",
      "success"
    );
    router.refresh();
    onDone();
  };

  const handleSkip = () => {
    showToast(
      `Kept previous status mode (${currentStatus.effectiveMode.replace("_", " ")})`,
      "success"
    );
    onDone();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-status-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#073B4C]/65 backdrop-blur-xs p-0 sm:p-4"
    >
      <div className="bg-white rounded-t-2xl sm:rounded-2xl border border-[#DCE8E3] shadow-xl max-w-lg w-full max-h-[92dvh] flex flex-col overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[#DCE8E3] bg-[#F7FBF9]">
          <h2
            id="login-status-title"
            className="text-lg font-bold text-[#073B4C]"
          >
            How should the website status work now?
          </h2>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5B6B72] mt-1.5">
            <Clock className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
            <span>{todaySummary}</span>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
          {currentStatus.effectiveMode !== "auto" && (
            <div className="rounded-xl bg-[#FFF1E6] border border-[#F58220]/40 p-3.5 text-xs sm:text-sm text-[#102A33] flex items-start gap-2.5">
              <AlertCircle
                className="h-4 w-4 text-[#F58220] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Currently active:{" "}
                <strong className="text-[#9A3412]">
                  {currentStatus.effectiveMode === "force_open"
                    ? "Force Open"
                    : "Force Closed"}
                </strong>
                {currentStatus.overrideUntilFormatted
                  ? ` (until ${currentStatus.overrideUntilFormatted})`
                  : ""}
                . Choosing an option below will update it.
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
                  name="login-status-choice"
                  checked={choice === "auto"}
                  onChange={() => setChoice("auto")}
                  className="mt-1 h-4 w-4 text-[#008C7A] focus:ring-[#008C7A]"
                />
                <div>
                  <span className="block font-bold text-sm text-[#073B4C]">
                    Use usual timing
                  </span>
                  <span className="block text-xs text-[#5B6B72] mt-0.5 leading-relaxed">
                    Open, break and closed status will follow today&apos;s regular timing automatically.
                  </span>
                </div>
              </div>
            </label>

            <div
              className={`rounded-xl border p-4 transition-colors ${
                choice === "force_open"
                  ? "border-[#008C7A] bg-[#E8F5F1]/40"
                  : "border-[#DCE8E3] bg-white hover:bg-[#F7FBF9]"
              }`}
            >
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="login-status-choice"
                  checked={choice === "force_open"}
                  onChange={() => setChoice("force_open")}
                  className="mt-1 h-4 w-4 text-[#008C7A] focus:ring-[#008C7A]"
                />
                <div>
                  <span className="block font-bold text-sm text-[#073B4C]">
                    Force open
                  </span>
                  <span className="block text-xs text-[#5B6B72] mt-0.5 leading-relaxed">
                    Show Open now, even if regular timing or break time says otherwise.
                  </span>
                </div>
              </label>

              {choice === "force_open" && (
                <StatusDurationPicker
                  scope={scope}
                  onScopeChange={setScope}
                  customDateTime={customDateTime}
                  onCustomDateTimeChange={setCustomDateTime}
                  allowUntilLogout
                />
              )}
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-3.5 border-t border-[#DCE8E3] bg-white flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
          <button
            type="button"
            disabled={saving}
            onClick={handleSkip}
            className="w-full sm:w-auto rounded-xl border border-[#DCE8E3] px-4 min-h-[44px] text-sm font-semibold text-[#5B6B72] hover:bg-[#F7FBF9] disabled:opacity-50"
          >
            Skip for now (keep previous)
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleContinue}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{saving ? "Saving..." : "Continue to Dashboard"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
