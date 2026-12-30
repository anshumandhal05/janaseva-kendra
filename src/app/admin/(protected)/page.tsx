import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  MessageSquare,
  Settings,
  Star,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { computeKendraStatus } from "@/lib/kendra-status";
import { StatusControlCard } from "@/components/admin/StatusControlCard";
import type { Enquiry, Service, SiteSettings, WeeklyHour } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [servicesRes, settingsRes, hoursRes, enquiriesRes] = await Promise.all([
    supabase
      .from("services")
      .select("id, is_active, is_featured")
      .returns<Pick<Service, "id" | "is_active" | "is_featured">[]>(),
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle<SiteSettings>(),
    supabase
      .from("weekly_hours")
      .select("*")
      .order("day_of_week", { ascending: true })
      .returns<WeeklyHour[]>(),
    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5)
      .returns<Enquiry[]>(),
  ]);

  const services = servicesRes.data ?? [];
  const totalServices = services.length;
  const activeServices = services.filter((s) => s.is_active).length;
  const featuredServices = services.filter((s) => s.is_featured).length;
  const enquiries = enquiriesRes.data ?? [];
  const weeklyHours: WeeklyHour[] = (hoursRes.data ?? []).map((h) => ({
    ...h,
    break_enabled: Boolean(h.break_enabled),
    break_start: h.break_start || "13:30",
    break_end: h.break_end || "14:30",
    break_label: h.break_label || "Break",
  }));

  const status = settingsRes.data
    ? computeKendraStatus(settingsRes.data, weeklyHours)
    : null;

  const badgeStyle =
    status?.state === "open"
      ? "bg-[#EAF7EE] text-[#14532D] border-[#35B558]/40"
      : status?.state === "break"
        ? "bg-[#FFF1E6] text-[#9A3412] border-[#F58220]/40"
        : "bg-slate-100 text-[#102A33] border-slate-300";

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#073B4C]">Dashboard</h1>
          <p className="text-sm text-[#5B6B72] mt-0.5">
            Overview of services, kendra open/break/closed status, and recent enquiries.
          </p>
        </div>
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
          <Link
            href="/admin/services"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-4 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] transition-colors"
          >
            <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Manage Services</span>
          </Link>
          <Link
            href="/admin/settings"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE8E3] bg-white px-4 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:bg-[#E8F5F1] transition-colors"
          >
            <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Settings & Timings</span>
          </Link>
        </div>
      </div>

      {settingsRes.data && (
        <StatusControlCard
          settings={settingsRes.data}
          weeklyHours={weeklyHours}
        />
      )}

      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="rounded-2xl border border-[#DCE8E3] bg-white p-4 sm:p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-[#5B6B72] text-xs font-semibold uppercase tracking-wider">
            <span>Total Services</span>
            <ClipboardList className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#073B4C]">{totalServices}</p>
        </div>

        <div className="rounded-2xl border border-[#DCE8E3] bg-white p-4 sm:p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-[#5B6B72] text-xs font-semibold uppercase tracking-wider">
            <span>Active Services</span>
            <CheckCircle2 className="h-4 w-4 text-[#35B558] shrink-0" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#073B4C]">{activeServices}</p>
        </div>

        <div className="rounded-2xl border border-[#DCE8E3] bg-white p-4 sm:p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-[#5B6B72] text-xs font-semibold uppercase tracking-wider">
            <span>Featured</span>
            <Star className="h-4 w-4 text-[#F58220] shrink-0" aria-hidden="true" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-[#073B4C]">{featuredServices}</p>
        </div>

        <div className="rounded-2xl border border-[#DCE8E3] bg-white p-4 sm:p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-[#5B6B72] text-xs font-semibold uppercase tracking-wider">
            <span>Status (IST)</span>
            <Clock className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
          </div>
          {status ? (
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs sm:text-sm font-semibold border ${badgeStyle}`}
              >
                {status.label}
              </span>
              <p className="text-xs text-[#5B6B72] mt-1.5 leading-snug">
                {status.reason}
              </p>
            </div>
          ) : (
            <p className="text-sm text-[#5B6B72]">Not configured</p>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCE8E3] bg-white overflow-hidden shadow-xs">
        <div className="px-4 sm:px-6 py-4 border-b border-[#DCE8E3] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-[#008C7A] shrink-0" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#073B4C]">Recent Enquiries</h2>
          </div>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center min-h-[40px] text-xs font-semibold text-[#008C7A] hover:underline shrink-0"
          >
            View all
          </Link>
        </div>

        {enquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#5B6B72]">
            No enquiries submitted yet.
          </div>
        ) : (
          <ul className="divide-y divide-[#DCE8E3]">
            {enquiries.map((item) => (
              <li
                key={item.id}
                className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-[#073B4C]">
                    {item.name}{" "}
                    <span className="font-normal text-[#5B6B72]">({item.phone})</span>
                  </p>
                  <p className="text-xs text-[#5B6B72] mt-0.5 break-words">
                    Service: <strong className="text-[#102A33]">{item.service_name}</strong>
                    {item.message ? ` — ${item.message}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                      item.status === "completed"
                        ? "bg-[#EAF7EE] text-[#14532D] border border-[#35B558]/40"
                        : item.status === "contacted"
                          ? "bg-[#FFF1E6] text-[#9A3412] border border-[#F58220]/40"
                          : "bg-[#E8F5F1] text-[#073B4C] border border-[#DCE8E3]"
                    }`}
                  >
                    {item.status}
                  </span>
                  <span className="text-xs text-[#5B6B72]">
                    {new Date(item.created_at).toLocaleDateString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
