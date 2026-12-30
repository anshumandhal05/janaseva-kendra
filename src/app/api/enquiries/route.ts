import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry input" },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ saved: false }, { status: 200 });
    }

    const supabase = await createClient();
    const { error } = await supabase.from("enquiries").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      service_id: parsed.data.service_id ?? null,
      service_name: parsed.data.service_name,
      message: parsed.data.message,
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to save enquiry right now.", saved: false },
        { status: 500 }
      );
    }

    return NextResponse.json({ saved: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
