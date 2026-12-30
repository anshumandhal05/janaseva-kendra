import { z } from "zod";

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

function toMinutes(time24: string): number {
  const [h, m] = time24.split(":").map(Number);
  return h * 60 + m;
}

export const serviceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Service name must be at least 2 characters")
    .max(120, "Service name must be under 120 characters"),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .max(120, "Slug is too long")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain only lowercase letters, numbers, and hyphens"
    ),
  category: z.string().trim().min(2, "Category is required").max(60),
  short_description: z
    .string()
    .trim()
    .min(10, "Short description must be at least 10 characters")
    .max(240, "Short description must be under 240 characters"),
  full_description: z
    .string()
    .trim()
    .min(15, "Full description must be at least 15 characters")
    .max(2000, "Full description must be under 2000 characters"),
  price: z.coerce
    .number()
    .min(0, "Price cannot be negative")
    .max(100000, "Price is too high"),
  price_note: z.string().trim().max(200, "Price note is too long").default(""),
  processing_time: z
    .string()
    .trim()
    .min(2, "Processing time is required")
    .max(120),
  required_documents: z
    .array(z.string().trim().min(1, "Document name cannot be empty"))
    .min(1, "Add at least one required document"),
  important_notes: z.string().trim().max(1000).default(""),
  icon: z.string().trim().min(1).max(50).default("FileText"),
  image_url: z.string().trim().url().nullable().optional().default(null),
  image_path: z.string().trim().max(500).nullable().optional().default(null),
  image_alt: z.string().trim().max(240).nullable().optional().default(null),
  is_active: z.boolean().default(true),
  is_featured: z.boolean().default(false),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;

export const siteSettingsSchema = z.object({
  kendra_name: z.string().trim().min(2, "Kendra name is required").max(120),
  tagline: z.string().trim().min(5, "Tagline is required").max(220),
  place: z.string().trim().min(2, "Place / city is required").max(120),
  address: z.string().trim().min(5, "Address is required").max(400),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(25),
  whatsapp_number: z
    .string()
    .trim()
    .regex(/^\d{10,15}$/, "Enter WhatsApp number with country code, digits only (e.g. 919876543210)"),
  email: z.string().trim().email("Enter a valid email address"),
  google_maps_link: z
    .string()
    .trim()
    .url("Enter a valid Google Maps URL"),
  notice_text: z.string().trim().max(500).default(""),
  notice_visible: z.boolean().default(false),
  status_override: z.enum(["auto", "force_open", "force_closed"]).default("auto"),
  status_override_until: z.string().datetime({ offset: true }).nullable().optional().default(null),
  status_override_scope: z
    .enum(["indefinite", "until_logout", "today", "until_datetime"])
    .optional()
    .default("indefinite"),
  closed_reason: z.string().trim().max(240).default(""),
});

export type SiteSettingsFormValues = z.infer<typeof siteSettingsSchema>;

export const statusModeUpdateSchema = z.object({
  status_override: z.enum(["auto", "force_open", "force_closed"]),
  status_override_scope: z.enum([
    "indefinite",
    "until_logout",
    "today",
    "until_datetime",
  ]),
  status_override_until: z.string().nullable().optional().default(null),
  closed_reason: z.string().trim().max(240).optional().default(""),
});

export type StatusModeUpdateInput = z.infer<typeof statusModeUpdateSchema>;

export const weeklyHourItemSchema = z
  .object({
    day_of_week: z.number().int().min(0).max(6),
    day_name: z.string().trim().min(3).max(20),
    open_time: z.string().regex(timeRegex, "Use HH:MM 24-hour format"),
    close_time: z.string().regex(timeRegex, "Use HH:MM 24-hour format"),
    is_holiday: z.boolean(),
    break_enabled: z.boolean().default(false),
    break_start: z.string().regex(timeRegex, "Use HH:MM 24-hour format").default("13:30"),
    break_end: z.string().regex(timeRegex, "Use HH:MM 24-hour format").default("14:30"),
    break_label: z.string().trim().max(40).default("Break"),
  })
  .superRefine((item, ctx) => {
    if (item.is_holiday) return;

    const openMin = toMinutes(item.open_time);
    const closeMin = toMinutes(item.close_time);
    if (closeMin <= openMin) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `${item.day_name}: Closing time must be after opening time`,
        path: ["close_time"],
      });
    }

    if (item.break_enabled) {
      const bStart = toMinutes(item.break_start);
      const bEnd = toMinutes(item.break_end);
      if (bStart <= openMin) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${item.day_name}: Break start must be after opening time`,
          path: ["break_start"],
        });
      }
      if (bEnd <= bStart) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${item.day_name}: Break end must be after break start`,
          path: ["break_end"],
        });
      }
      if (bEnd >= closeMin) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${item.day_name}: Break end must be before closing time`,
          path: ["break_end"],
        });
      }
    }
  });

export const weeklyHoursSchema = z.object({
  hours: z.array(weeklyHourItemSchema).length(7),
});

export type WeeklyHourFormItem = z.infer<typeof weeklyHourItemSchema>;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,18}$/, "Please enter a valid phone / WhatsApp number"),
  service_id: z.string().uuid().nullable().optional(),
  service_name: z.string().trim().min(2, "Please select a service").max(150),
  message: z.string().trim().max(1000, "Message is too long").default(""),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
