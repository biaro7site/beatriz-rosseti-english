import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Credenciais inválidas." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Acesso liberado em modo demonstração.",
  });
}
