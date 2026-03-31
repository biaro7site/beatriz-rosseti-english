import { NextResponse } from "next/server";
import { z } from "zod";

import { getSupabaseServerClient } from "@/lib/supabase";

const schema = z.object({
  answers: z.record(z.string(), z.number()),
  result: z.string(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Resultado inválido." }, { status: 400 });
  }

  const supabase = getSupabaseServerClient();

  if (supabase) {
    await supabase.from("level_tests").insert({
      answers: parsed.data.answers,
      result: parsed.data.result,
    });
  }

  return NextResponse.json({ ok: true });
}
