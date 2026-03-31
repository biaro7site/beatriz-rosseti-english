import { NextResponse } from "next/server";
import { z } from "zod";

import { getSupabaseServerClient } from "@/lib/supabase";

const schema = z.object({
  name: z.string().min(2),
  email: z.email(),
  goal: z.string().min(8),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Confira os campos e tente novamente." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseServerClient();

  if (supabase) {
    await supabase.from("contacts").insert(parsed.data);
  }

  return NextResponse.json({
    message: "Mensagem recebida. Em breve a Beatriz entra em contato.",
  });
}
