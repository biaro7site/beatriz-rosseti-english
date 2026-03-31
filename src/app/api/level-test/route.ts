import { NextResponse } from "next/server";
import { z } from "zod";

import { getSupabaseServerClient } from "@/lib/supabase";

const schema = z.object({
  ageGroup: z.string(),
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
    const payload = {
      age_group: parsed.data.ageGroup,
      answers: parsed.data.answers,
      result: parsed.data.result,
    };

    const insertWithAgeGroup = await supabase.from("level_tests").insert(payload);

    if (insertWithAgeGroup.error) {
      await supabase.from("level_tests").insert({
        answers: parsed.data.answers,
        result: parsed.data.result,
      });
    }
  }

  return NextResponse.json({ ok: true });
}
