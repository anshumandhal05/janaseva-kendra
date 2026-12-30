import { createClient } from "@/lib/supabase/server";
import type { Enquiry } from "@/types/database";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Enquiry[]>();

  return <EnquiriesManager initialEnquiries={data ?? []} />;
}
