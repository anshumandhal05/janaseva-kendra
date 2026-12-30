import type {
  ServiceTranslatedFields,
  SiteSettingsTranslatedFields,
  TargetLocale,
  TranslationStatusMap,
} from "@/lib/translate";

export type StatusOverride = "auto" | "force_open" | "force_closed";
export type StatusOverrideScope =
  | "indefinite"
  | "until_logout"
  | "today"
  | "until_datetime";
export type PublicStatusState = "open" | "break" | "closed";
export type EnquiryStatus = "new" | "contacted" | "completed";
export type AdminRole = "admin" | "super_admin";

export const SERVICE_CATEGORIES = [
  "Identity",
  "Certificates",
  "Government Schemes",
  "Payments",
  "Online Forms",
  "Print Services",
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export interface Service {
  id: string;
  name: string;
  slug: string;
  category: string;
  short_description: string;
  full_description: string;
  price: number;
  price_note: string;
  processing_time: string;
  required_documents: string[];
  important_notes: string;
  icon: string;
  image_url: string | null;
  image_path: string | null;
  image_alt: string | null;
  is_active: boolean;
  is_featured: boolean;
  sort_order: number;
  translations?: Partial<Record<TargetLocale, ServiceTranslatedFields>>;
  translation_status?: TranslationStatusMap;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: number;
  kendra_name: string;
  tagline: string;
  place: string;
  address: string;
  phone: string;
  whatsapp_number: string;
  email: string;
  google_maps_link: string;
  notice_text: string;
  notice_visible: boolean;
  status_override: StatusOverride;
  status_override_until: string | null;
  status_override_scope: StatusOverrideScope;
  status_updated_at: string | null;
  status_updated_by: string | null;
  closed_reason: string;
  translations?: Partial<Record<TargetLocale, SiteSettingsTranslatedFields>>;
  translation_status?: TranslationStatusMap;
  updated_at: string;
}

export interface WeeklyHour {
  id: number;
  day_of_week: number; // 0 = Sunday .. 6 = Saturday
  day_name: string;
  open_time: string; // HH:MM (24h)
  close_time: string; // HH:MM (24h)
  is_holiday: boolean;
  break_enabled: boolean;
  break_start: string; // HH:MM (24h)
  break_end: string; // HH:MM (24h)
  break_label: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  service_id: string | null;
  service_name: string;
  message: string;
  status: EnquiryStatus;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  user_id: string;
  email: string;
  role: AdminRole;
  created_at: string;
}

export interface KendraOpenStatus {
  state: PublicStatusState;
  isOpen: boolean;
  label: "Open Now" | "On Break" | "Closed";
  reason: string;
  todayTimingText: string;
  todayBreakText: string | null;
  effectiveMode: StatusOverride;
  overrideExpired: boolean;
  overrideUntilFormatted: string | null;
  istDayIndex: number;
}
