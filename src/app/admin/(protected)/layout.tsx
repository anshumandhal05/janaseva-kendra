import { redirect } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient, getAuthenticatedAdmin } from "@/lib/supabase/server";
import { signOutAction } from "@/app/admin/actions";
import { SetupBanner } from "@/components/public/SetupBanner";
import { AdminShell } from "@/components/admin/AdminShell";
import type { SiteSettings, WeeklyHour } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) {
    return <SetupBanner mode="missing-env" />;
  }

  const { user, adminRecord } = await getAuthenticatedAdmin();

  if (!user) {
    redirect("/admin/login");
  }

  if (!adminRecord) {
    return (
      <div className="min-h-screen bg-[#F7FBF9] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#DCE8E3] rounded-2xl p-8 text-center space-y-4 shadow-sm">
          <div className="h-12 w-12 rounded-xl bg-[#FFF1E6] border border-[#F58220]/40 text-[#F58220] flex items-center justify-center mx-auto">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-[#073B4C]">Access Denied</h1>
          <p className="text-sm text-[#5B6B72]">
            Your account (<strong>{user.email}</strong>) is signed in, but is not
            registered in the <code className="bg-[#F7FBF9] px-1 rounded">admin_users</code>{" "}
            table.
          </p>
          <form action={signOutAction}>
            <button
              type="submit"
              className="rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] transition-colors"
            >
              Sign Out
            </button>
          </form>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const [settingsRes, hoursRes] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle<SiteSettings>(),
    supabase
      .from("weekly_hours")
      .select("*")
      .order("day_of_week", { ascending: true })
      .returns<WeeklyHour[]>(),
  ]);

  const normalizedHours: WeeklyHour[] = (hoursRes.data ?? []).map((h) => ({
    ...h,
    break_enabled: Boolean(h.break_enabled),
    break_start: h.break_start || "13:30",
    break_end: h.break_end || "14:30",
    break_label: h.break_label || "Break",
  }));

  return (
    <AdminShell
      adminEmail={user.email}
      settings={settingsRes.data ?? null}
      weeklyHours={normalizedHours}
    >
      {children}
    </AdminShell>
  );
}
