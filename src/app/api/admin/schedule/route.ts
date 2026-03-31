import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin-auth";
import {
  addScheduleSlot,
  editScheduleSlot,
  listSchedule,
  removeScheduleSlot,
  setBookingStatus,
} from "@/lib/schedule-service";

const slotSchema = z.object({
  startsAt: z.string().datetime(),
});

const slotUpdateSchema = z.object({
  slotId: z.string().min(1),
  startsAt: z.string().datetime(),
});

const slotDeleteSchema = z.object({
  slotId: z.string().min(1),
});

const bookingUpdateSchema = z.object({
  bookingId: z.string().min(1),
  status: z.enum(["processing", "confirmed", "cancelled"]),
});

async function ensureAdmin() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return isValidAdminSession(session);
}

export async function GET() {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }

  const schedule = await listSchedule();
  return NextResponse.json({ ok: true, schedule });
}

export async function POST(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }

  const body = await request.json();
  const parsed = slotSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Horário inválido." }, { status: 400 });
  }

  await addScheduleSlot(parsed.data.startsAt);
  const schedule = await listSchedule();
  return NextResponse.json({ ok: true, schedule });
}

export async function PATCH(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }

  const body = await request.json();

  const parsedBooking = bookingUpdateSchema.safeParse(body);
  if (parsedBooking.success) {
    await setBookingStatus(parsedBooking.data.bookingId, parsedBooking.data.status);
    const schedule = await listSchedule();
    return NextResponse.json({ ok: true, schedule });
  }

  const parsedSlot = slotUpdateSchema.safeParse(body);
  if (!parsedSlot.success) {
    return NextResponse.json({ ok: false, message: "Atualização inválida." }, { status: 400 });
  }

  await editScheduleSlot(parsedSlot.data.slotId, parsedSlot.data.startsAt);
  const schedule = await listSchedule();
  return NextResponse.json({ ok: true, schedule });
}

export async function DELETE(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }

  const body = await request.json();
  const parsed = slotDeleteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Horário inválido." }, { status: 400 });
  }

  await removeScheduleSlot(parsed.data.slotId);
  const schedule = await listSchedule();
  return NextResponse.json({ ok: true, schedule });
}
