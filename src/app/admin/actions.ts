"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient, getAuthenticatedAdmin } from "@/lib/supabase/server";
import {
  serviceSchema,
  siteSettingsSchema,
  statusModeUpdateSchema,
  weeklyHoursSchema,
  type ServiceFormValues,
  type SiteSettingsFormValues,
  type StatusModeUpdateInput,
  type WeeklyHourFormItem,
} from "@/lib/validations";
import {
  translateServiceContent,
  translateSiteSettingsContent,
} from "@/lib/translate";
import type { EnquiryStatus, Service, SiteSettings } from "@/types/database";

async function requireAdmin() {
  const { user, adminRecord } = await getAuthenticatedAdmin();
  if (!user || !adminRecord) {
    throw new Error("Unauthorized: Admin access required.");
  }
  const supabase = await createClient();
  return { supabase, user, adminRecord };
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateStatusModeAction(input: StatusModeUpdateInput) {
  const parsed = statusModeUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid status mode" };
  }

  try {
    const { supabase, user } = await requireAdmin();
    const isAuto = parsed.data.status_override === "auto";
    const { error } = await supabase
      .from("site_settings")
      .update({
        status_override: parsed.data.status_override,
        status_override_scope: isAuto
          ? "indefinite"
          : parsed.data.status_override_scope,
        status_override_until: isAuto ? null : parsed.data.status_override_until,
        closed_reason:
          parsed.data.status_override === "force_closed"
            ? parsed.data.closed_reason
            : "",
        status_updated_at: new Date().toISOString(),
        status_updated_by: user.id,
      })
      .eq("id", 1);

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function logoutWithStatusAction(input: StatusModeUpdateInput) {
  const parsed = statusModeUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid status mode" };
  }

  try {
    const { supabase, user } = await requireAdmin();
    const isAuto = parsed.data.status_override === "auto";
    const { error } = await supabase
      .from("site_settings")
      .update({
        status_override: parsed.data.status_override,
        status_override_scope: isAuto
          ? "indefinite"
          : parsed.data.status_override_scope,
        status_override_until: isAuto ? null : parsed.data.status_override_until,
        closed_reason:
          parsed.data.status_override === "force_closed"
            ? parsed.data.closed_reason
            : "",
        status_updated_at: new Date().toISOString(),
        status_updated_by: user.id,
      })
      .eq("id", 1);

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");

    await supabase.auth.signOut();
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Logout failed" };
  }

  redirect("/admin/login");
}

export async function createServiceAction(input: ServiceFormValues) {
  const parsed = serviceSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid service data" };
  }

  try {
    const { supabase } = await requireAdmin();
    const { translations, translation_status } = await translateServiceContent({
      name: parsed.data.name,
      category: parsed.data.category,
      short_description: parsed.data.short_description,
      full_description: parsed.data.full_description,
      price_note: parsed.data.price_note,
      processing_time: parsed.data.processing_time,
      required_documents: parsed.data.required_documents,
      important_notes: parsed.data.important_notes,
      image_alt: parsed.data.image_alt ?? null,
    });

    const { error } = await supabase.from("services").insert({
      ...parsed.data,
      required_documents: parsed.data.required_documents,
      translations,
      translation_status,
    });

    if (error) {
      if (error.code === "23505") {
        return { error: "A service with this slug already exists." };
      }
      return { error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/services");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function updateServiceAction(id: string, input: ServiceFormValues) {
  const parsed = serviceSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid service data" };
  }

  try {
    const { supabase } = await requireAdmin();
    const { data: existing } = await supabase
      .from("services")
      .select("image_path")
      .eq("id", id)
      .maybeSingle<{ image_path: string | null }>();

    const { translations, translation_status } = await translateServiceContent({
      name: parsed.data.name,
      category: parsed.data.category,
      short_description: parsed.data.short_description,
      full_description: parsed.data.full_description,
      price_note: parsed.data.price_note,
      processing_time: parsed.data.processing_time,
      required_documents: parsed.data.required_documents,
      important_notes: parsed.data.important_notes,
      image_alt: parsed.data.image_alt ?? null,
    });

    const { error } = await supabase
      .from("services")
      .update({
        ...parsed.data,
        required_documents: parsed.data.required_documents,
        translations,
        translation_status,
      })
      .eq("id", id);

    if (error) {
      if (error.code === "23505") {
        return { error: "A service with this slug already exists." };
      }
      return { error: error.message };
    }

    const oldPath = existing?.image_path;
    const newPath = parsed.data.image_path;
    if (oldPath && oldPath !== newPath) {
      await supabase.storage.from("service-images").remove([oldPath]);
    }

    revalidatePath("/");
    revalidatePath(`/services/${parsed.data.slug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/services");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function toggleServiceFieldAction(
  id: string,
  field: "is_active" | "is_featured",
  value: boolean
) {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("services")
      .update({ [field]: value })
      .eq("id", id);

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/services");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function updateServiceOrderAction(id: string, sortOrder: number) {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("services")
      .update({ sort_order: sortOrder })
      .eq("id", id);

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/admin/services");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function deleteServiceAction(id: string) {
  try {
    const { supabase } = await requireAdmin();
    const { data: existing } = await supabase
      .from("services")
      .select("image_path")
      .eq("id", id)
      .maybeSingle<{ image_path: string | null }>();

    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) return { error: error.message };

    if (existing?.image_path) {
      await supabase.storage.from("service-images").remove([existing.image_path]);
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/services");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function cleanupUnusedServiceImageAction(imagePath: string) {
  if (!imagePath) return { success: true };
  try {
    const { supabase } = await requireAdmin();
    await supabase.storage.from("service-images").remove([imagePath]);
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function retryServiceTranslationAction(id: string) {
  try {
    const { supabase } = await requireAdmin();
    const { data: row, error: fetchErr } = await supabase
      .from("services")
      .select("*")
      .eq("id", id)
      .maybeSingle<Service>();

    if (fetchErr || !row) {
      return { error: fetchErr?.message || "Service not found" };
    }

    const docs = Array.isArray(row.required_documents)
      ? row.required_documents.map((d) => String(d))
      : [];

    const { translations, translation_status } = await translateServiceContent({
      name: row.name,
      category: row.category,
      short_description: row.short_description,
      full_description: row.full_description,
      price_note: row.price_note || "",
      processing_time: row.processing_time,
      required_documents: docs,
      important_notes: row.important_notes || "",
      image_alt: row.image_alt ?? null,
    });

    const { error } = await supabase
      .from("services")
      .update({ translations, translation_status })
      .eq("id", id);

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath(`/services/${row.slug}`);
    revalidatePath("/admin/services");
    return {
      success: translation_status.or === "done" && translation_status.hi === "done",
      error:
        translation_status.or === "done" && translation_status.hi === "done"
          ? undefined
          : translation_status.error || "Translation still pending/failed",
    };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Retry failed" };
  }
}

export async function updateSiteSettingsAction(input: SiteSettingsFormValues) {
  const parsed = siteSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid settings" };
  }

  try {
    const { supabase } = await requireAdmin();
    const { translations, translation_status } =
      await translateSiteSettingsContent({
        tagline: parsed.data.tagline,
        place: parsed.data.place,
        address: parsed.data.address,
        notice_text: parsed.data.notice_text,
        closed_reason: parsed.data.closed_reason,
      });

    const { error } = await supabase
      .from("site_settings")
      .upsert(
        {
          id: 1,
          ...parsed.data,
          translations,
          translation_status,
        },
        { onConflict: "id" }
      );

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function retrySettingsTranslationAction() {
  try {
    const { supabase } = await requireAdmin();
    const { data: row, error: fetchErr } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle<SiteSettings>();

    if (fetchErr || !row) {
      return { error: fetchErr?.message || "Settings not found" };
    }

    const { translations, translation_status } =
      await translateSiteSettingsContent({
        tagline: row.tagline,
        place: row.place,
        address: row.address,
        notice_text: row.notice_text || "",
        closed_reason: row.closed_reason || "",
      });

    const { error } = await supabase
      .from("site_settings")
      .update({ translations, translation_status })
      .eq("id", 1);

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/admin/settings");
    return {
      success: translation_status.or === "done" && translation_status.hi === "done",
      error:
        translation_status.or === "done" && translation_status.hi === "done"
          ? undefined
          : translation_status.error || "Translation still pending/failed",
    };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Retry failed" };
  }
}

export async function updateWeeklyHoursAction(hours: WeeklyHourFormItem[]) {
  const parsed = weeklyHoursSchema.safeParse({ hours });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid weekly hours" };
  }

  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("weekly_hours")
      .upsert(parsed.data.hours, { onConflict: "day_of_week" });

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function updateEnquiryStatusAction(
  id: string,
  status: EnquiryStatus
) {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);

    if (error) return { error: error.message };

    revalidatePath("/admin");
    revalidatePath("/admin/enquiries");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}

export async function deleteEnquiryAction(id: string) {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) return { error: error.message };

    revalidatePath("/admin");
    revalidatePath("/admin/enquiries");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
  }
}
