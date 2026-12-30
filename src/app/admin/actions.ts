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
import type { EnquiryStatus } from "@/types/database";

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
    const { error } = await supabase.from("services").insert({
      ...parsed.data,
      required_documents: parsed.data.required_documents,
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

    const { error } = await supabase
      .from("services")
      .update({
        ...parsed.data,
        required_documents: parsed.data.required_documents,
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

export async function updateSiteSettingsAction(input: SiteSettingsFormValues) {
  const parsed = siteSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid settings" };
  }

  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("site_settings")
      .upsert({ id: 1, ...parsed.data }, { onConflict: "id" });

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Action failed" };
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
