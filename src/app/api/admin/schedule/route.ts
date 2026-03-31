import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import {
  addScheduleSlot,
  editScheduleSlot,
  listSchedule,
  removeScheduleSlot,
  setBookingStatus,
} from "@/lib/schedule-service";
import {
  getStudentAuthState,
  STUDENT_REFRESH_COOKIE,
  STUDENT_ROLE_COOKIE,
  STUDENT_SESSION_COOKIE,
} from "@/lib/student-auth";

const slotSchema = z.object({
  startsAt: z.string().datetime(),
  availabilityStatus: z.enum(["available", "blocked"]).optional(),
  blockedNote: z.string().nullable().optional(),
});

const slotUpdateSchema = z.object({
  slotId: z.string().min(1),
  startsAt: z.string().datetime().optional(),
  availabilityStatus: z.enum(["available", "blocked"]).optional(),
  blockedNote: z.string().nullable().optional(),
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
  const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value;
  const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value;
  const roleCookie = cookieStore.get(STUDENT_ROLE_COOKIE)?.value;
  const authState = await getStudentAuthState(accessToken, refreshToken);
  return authState.loggedIn && (authState.role === "admin" || roleCookie === "admin");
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

  await addScheduleSlot({
    startsAt: parsed.data.startsAt,
    availabilityStatus: parsed.data.availabilityStatus,
    blockedNote: parsed.data.blockedNote,
  });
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

  await editScheduleSlot(parsedSlot.data.slotId, {
    startsAt: parsedSlot.data.startsAt,
    availabilityStatus: parsedSlot.data.availabilityStatus,
    blockedNote: parsedSlot.data.blockedNote,
  });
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
