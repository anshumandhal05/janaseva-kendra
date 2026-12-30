import { isSupabaseConfigured } from "./supabase/config";
import { createClient } from "./supabase/server";
import type { Service, SiteSettings, WeeklyHour } from "@/types/database";

export interface PublicSiteDataResult {
  configured: boolean;
  error: string | null;
  settings: SiteSettings | null;
  weeklyHours: WeeklyHour[];
  services: Service[];
}

function normalizeDocuments(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  return [];
}

function normalizeService(row: Service): Service {
  return {
    ...row,
    price: Number(row.price),
    image_url: row.image_url ?? null,
    image_path: row.image_path ?? null,
    image_alt: row.image_alt ?? null,
    translations: row.translations ?? {},
    translation_status: row.translation_status ?? {},
    required_documents: normalizeDocuments(row.required_documents),
  };
}

function normalizeSettings(row: SiteSettings | null): SiteSettings | null {
  if (!row) return null;
  return {
    ...row,
    status_override: row.status_override ?? "auto",
    status_override_until: row.status_override_until ?? null,
    status_override_scope: row.status_override_scope ?? "indefinite",
    status_updated_at: row.status_updated_at ?? null,
    status_updated_by: row.status_updated_by ?? null,
    translations: row.translations ?? {},
    translation_status: row.translation_status ?? {},
  };
}

function normalizeHour(row: WeeklyHour): WeeklyHour {
  return {
    ...row,
    break_enabled: Boolean(row.break_enabled),
    break_start: row.break_start || "13:30",
    break_end: row.break_end || "14:30",
    break_label: row.break_label || "Break",
  };
}

export async function getPublicSiteData(): Promise<PublicSiteDataResult> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      error: null,
      settings: null,
      weeklyHours: [],
      services: [],
    };
  }

  try {
    const supabase = await createClient();

    const [settingsRes, hoursRes, servicesRes] = await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle<SiteSettings>(),
      supabase
        .from("weekly_hours")
        .select("*")
        .order("day_of_week", { ascending: true })
        .returns<WeeklyHour[]>(),
      supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("name", { ascending: true })
        .returns<Service[]>(),
    ]);

    const firstError = settingsRes.error || hoursRes.error || servicesRes.error;
    if (firstError) {
      return {
        configured: true,
        error: firstError.message,
        settings: null,
        weeklyHours: [],
        services: [],
      };
    }

    return {
      configured: true,
      error: null,
      settings: normalizeSettings(settingsRes.data ?? null),
      weeklyHours: (hoursRes.data ?? []).map(normalizeHour),
      services: (servicesRes.data ?? []).map(normalizeService),
    };
  } catch (err) {
    return {
      configured: true,
      error: err instanceof Error ? err.message : "Failed to load kendra data",
      settings: null,
      weeklyHours: [],
      services: [],
    };
  }
}

export async function getPublicServiceBySlug(slug: string): Promise<{
  configured: boolean;
  error: string | null;
  service: Service | null;
  settings: SiteSettings | null;
  weeklyHours: WeeklyHour[];
}> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      error: null,
      service: null,
      settings: null,
      weeklyHours: [],
    };
  }

  try {
    const supabase = await createClient();
    const [serviceRes, settingsRes, hoursRes] = await Promise.all([
      supabase
        .from("services")
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle<Service>(),
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle<SiteSettings>(),
      supabase
        .from("weekly_hours")
        .select("*")
        .order("day_of_week", { ascending: true })
        .returns<WeeklyHour[]>(),
    ]);

    const firstError = serviceRes.error || settingsRes.error || hoursRes.error;
    if (firstError) {
      return {
        configured: true,
        error: firstError.message,
        service: null,
        settings: null,
        weeklyHours: [],
      };
    }

    return {
      configured: true,
      error: null,
      service: serviceRes.data ? normalizeService(serviceRes.data) : null,
      settings: normalizeSettings(settingsRes.data ?? null),
      weeklyHours: (hoursRes.data ?? []).map(normalizeHour),
    };
  } catch (err) {
    return {
      configured: true,
      error: err instanceof Error ? err.message : "Failed to load service details",
      service: null,
      settings: null,
      weeklyHours: [],
    };
  }
}
