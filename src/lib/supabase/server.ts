import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { AdminUser } from "@/types/database";
import { getSupabaseEnv, isSupabaseConfigured } from "./config";

export async function createClient() {
  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase environment variables are missing. Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  const cookieStore = await cookies();
  const { url, anonKey } = getSupabaseEnv();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Called from a Server Component where cookies cannot be mutated.
        }
      },
    },
  });
}

export async function getAuthenticatedAdmin(): Promise<{
  user: { id: string; email: string } | null;
  adminRecord: AdminUser | null;
}> {
  if (!isSupabaseConfigured()) {
    return { user: null, adminRecord: null };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, adminRecord: null };
  }

  const { data: adminRecord } = await supabase
    .from("admin_users")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle<AdminUser>();

  return {
    user: { id: user.id, email: user.email ?? "" },
    adminRecord: adminRecord ?? null,
  };
}
