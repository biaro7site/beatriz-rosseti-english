import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { addAdminNote, listAdminNotes, removeAdminNote } from "@/lib/schedule-service";
import {
  getStudentAuthState,
  STUDENT_REFRESH_COOKIE,
  STUDENT_ROLE_COOKIE,
  STUDENT_SESSION_COOKIE,
} from "@/lib/student-auth";

const noteSchema = z.object({
  content: z.string().min(3),
});

const deleteSchema = z.object({
  noteId: z.string().min(1),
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

  const notes = await listAdminNotes();
  return NextResponse.json({ ok: true, notes });
}

export async function POST(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }

  const body = await request.json();
  const parsed = noteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Recado inválido." }, { status: 400 });
  }

  await addAdminNote(parsed.data.content);
  const notes = await listAdminNotes();
  return NextResponse.json({ ok: true, notes });
}

export async function DELETE(request: Request) {
  if (!(await ensureAdmin())) {
    return NextResponse.json({ ok: false, message: "Não autorizado." }, { status: 401 });
  }

  const body = await request.json();
  const parsed = deleteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Recado inválido." }, { status: 400 });
  }

  await removeAdminNote(parsed.data.noteId);
  const notes = await listAdminNotes();
  return NextResponse.json({ ok: true, notes });
}
