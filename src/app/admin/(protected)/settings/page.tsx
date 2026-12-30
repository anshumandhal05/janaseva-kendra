import { createClient } from "@/lib/supabase/server";
import type { SiteSettings, WeeklyHour } from "@/types/database";
import { SettingsManager } from "@/components/admin/SettingsManager";

export const dynamic = "force-dynamic";

const DEFAULT_HOURS: WeeklyHour[] = [
  { id: 1, day_of_week: 0, day_name: "Sunday", open_time: "10:00", close_time: "14:00", is_holiday: true, break_enabled: false, break_start: "13:30", break_end: "14:30", break_label: "Break", updated_at: "" },
  { id: 2, day_of_week: 1, day_name: "Monday", open_time: "09:30", close_time: "19:00", is_holiday: false, break_enabled: false, break_start: "13:30", break_end: "14:30", break_label: "Break", updated_at: "" },
  { id: 3, day_of_week: 2, day_name: "Tuesday", open_time: "09:30", close_time: "19:00", is_holiday: false, break_enabled: false, break_start: "13:30", break_end: "14:30", break_label: "Break", updated_at: "" },
  { id: 4, day_of_week: 3, day_name: "Wednesday", open_time: "09:30", close_time: "19:00", is_holiday: false, break_enabled: false, break_start: "13:30", break_end: "14:30", break_label: "Break", updated_at: "" },
  { id: 5, day_of_week: 4, day_name: "Thursday", open_time: "09:30", close_time: "19:00", is_holiday: false, break_enabled: false, break_start: "13:30", break_end: "14:30", break_label: "Break", updated_at: "" },
  { id: 6, day_of_week: 5, day_name: "Friday", open_time: "09:30", close_time: "19:00", is_holiday: false, break_enabled: false, break_start: "13:30", break_end: "14:30", break_label: "Break", updated_at: "" },
  { id: 7, day_of_week: 6, day_name: "Saturday", open_time: "09:30", close_time: "17:00", is_holiday: false, break_enabled: false, break_start: "13:30", break_end: "14:30", break_label: "Break", updated_at: "" },
];

const FALLBACK_SETTINGS: SiteSettings = {
  id: 1,
  kendra_name: "Anshuman Communication",
  tagline: "Fast, transparent digital & citizen documentation assistance",
  place: "Bhubaneswar, Odisha",
  address: "Plot No. 42, Main Market Road, Bhubaneswar, Odisha 751001",
  phone: "+91 98765 43210",
  whatsapp_number: "919876543210",
  email: "help@sevasetukendra.example",
  google_maps_link: "https://maps.google.com/?q=Bhubaneswar+Odisha",
  notice_text: "",
  notice_visible: false,
  status_override: "auto",
  status_override_until: null,
  status_override_scope: "indefinite",
  status_updated_at: null,
  status_updated_by: null,
  closed_reason: "",
  updated_at: "",
};

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const [settingsRes, hoursRes] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle<SiteSettings>(),
    supabase
      .from("weekly_hours")
      .select("*")
      .order("day_of_week", { ascending: true })
      .returns<WeeklyHour[]>(),
  ]);

  const settings = settingsRes.data
    ? {
        ...FALLBACK_SETTINGS,
        ...settingsRes.data,
        status_override_until: settingsRes.data.status_override_until ?? null,
        status_override_scope: settingsRes.data.status_override_scope ?? "indefinite",
      }
    : FALLBACK_SETTINGS;

  const hours =
    hoursRes.data?.length === 7
      ? hoursRes.data.map((h) => ({
          ...h,
          break_enabled: Boolean(h.break_enabled),
          break_start: h.break_start || "13:30",
          break_end: h.break_end || "14:30",
          break_label: h.break_label || "Break",
        }))
      : DEFAULT_HOURS;

  return <SettingsManager initialSettings={settings} initialHours={hours} />;
}
