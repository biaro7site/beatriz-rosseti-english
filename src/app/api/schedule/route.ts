import { NextResponse } from "next/server";
import { z } from "zod";

import { addBooking, listSchedule } from "@/lib/schedule-service";

const bookingSchema = z.object({
  slotId: z.string().min(1),
  startsAt: z.string().datetime().optional(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.email(),
  phone: z.string().min(8),
  planId: z.string().min(2).optional(),
  planName: z.string().min(2).optional(),
  lessonMode: z.string().min(2).optional(),
  amountDue: z.string().min(2).optional(),
  paymentMethod: z.string().min(2),
});

export async function GET() {
  const schedule = await listSchedule();
  return NextResponse.json({ schedule });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Dados do agendamento inválidos." },
      { status: 400 },
    );
  }

  const result = await addBooking(parsed.data);

  if ("error" in result) {
    return NextResponse.json({ ok: false, message: result.error }, { status: 409 });
  }

  return NextResponse.json({
    ok: true,
    message: "Horário reservado com sucesso. Status: em processamento.",
  });
}
