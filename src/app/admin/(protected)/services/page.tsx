import { createClient } from "@/lib/supabase/server";
import type { Service } from "@/types/database";
import { ServicesManager } from "@/components/admin/ServicesManager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true })
    .returns<Service[]>();

  const normalized: Service[] = (data ?? []).map((row) => ({
    ...row,
    price: Number(row.price),
    image_url: row.image_url ?? null,
    image_path: row.image_path ?? null,
    image_alt: row.image_alt ?? null,
    required_documents: Array.isArray(row.required_documents)
      ? row.required_documents.map((d) => String(d))
      : [],
  }));

  return <ServicesManager initialServices={normalized} />;
}
