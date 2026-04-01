import { getSupabaseServerClient } from "@/lib/supabase";
import {
  createAdminNote,
  createBooking,
  createScheduleSlot,
  deleteAdminNote,
  deleteScheduleSlot,
  expireProcessingBookings,
  getScheduleSnapshot,
  listAdminNotes as listAdminNotesFromStore,
  updateBookingStatus,
  updateScheduleSlot,
} from "@/lib/schedule-store";

export type ScheduleView = {
  id: string;
  startsAt: string;
  createdAt?: string;
  availabilityStatus: "available" | "blocked";
  blockedNote: string | null;
  status: "available" | "blocked" | "processing" | "confirmed";
  booking: null | {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    planId: string | null;
    planName: string | null;
    lessonMode: string | null;
    amountDue: string | null;
    paymentMethod: string;
    status: "processing" | "confirmed" | "cancelled";
    expiresAt: string | null;
    createdAt: string;
  };
};

export type AdminNoteView = {
  id: string;
  content: string;
  createdAt: string;
};

async function cleanupExpiredBookings() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    expireProcessingBookings();
    return;
  }

  const result = await supabase
    .from("bookings")
    .update({ status: "cancelled", expires_at: null })
    .eq("status", "processing")
    .lt("expires_at", new Date().toISOString());

  if (result.error) {
    const legacyResult = await supabase
      .from("bookings")
      .select("id, status, created_at")
      .eq("status", "processing");

    if (!legacyResult.error && legacyResult.data) {
      const expiredIds = legacyResult.data
        .filter((booking) => new Date(booking.created_at).getTime() + 2 * 24 * 60 * 60 * 1000 <= Date.now())
        .map((booking) => booking.id);

      if (expiredIds.length > 0) {
        await supabase.from("bookings").update({ status: "cancelled" }).in("id", expiredIds);
      }
    }
  }
}

async function fetchScheduleFromSupabase() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return null;
  }

  const modernSlots = await supabase
    .from("schedule_slots")
    .select("id, starts_at, created_at, availability_status, blocked_note")
    .order("starts_at", { ascending: true });

  const modernBookings = await supabase
    .from("bookings")
    .select(
      "id, slot_id, first_name, last_name, email, phone, plan_id, plan_name, lesson_mode, amount_due, payment_method, status, expires_at, created_at",
    )
    .order("created_at", { ascending: false });

  if (!modernSlots.error && !modernBookings.error && modernSlots.data && modernBookings.data) {
    return {
      slots: modernSlots.data.map((slot) => ({
        id: slot.id,
        startsAt: slot.starts_at,
        createdAt: slot.created_at,
        availabilityStatus: slot.availability_status,
        blockedNote: slot.blocked_note,
      })),
      bookings: modernBookings.data.map((booking) => ({
        id: booking.id,
        slotId: booking.slot_id,
        firstName: booking.first_name,
        lastName: booking.last_name,
        email: booking.email,
        phone: booking.phone,
        planId: booking.plan_id,
        planName: booking.plan_name,
        lessonMode: booking.lesson_mode,
        amountDue: booking.amount_due,
        paymentMethod: booking.payment_method,
        status: booking.status,
        expiresAt: booking.expires_at,
        createdAt: booking.created_at,
      })),
    };
  }

  const legacySlots = await supabase
    .from("schedule_slots")
    .select("id, starts_at, created_at")
    .order("starts_at", { ascending: true });

  const legacyBookings = await supabase
    .from("bookings")
    .select("id, slot_id, first_name, last_name, email, phone, payment_method, status, created_at")
    .order("created_at", { ascending: false });

  if (legacySlots.error || legacyBookings.error || !legacySlots.data || !legacyBookings.data) {
    return null;
  }

  return {
    slots: legacySlots.data.map((slot) => ({
      id: slot.id,
      startsAt: slot.starts_at,
      createdAt: slot.created_at,
      availabilityStatus: "available" as const,
      blockedNote: null,
    })),
    bookings: legacyBookings.data.map((booking) => ({
      id: booking.id,
      slotId: booking.slot_id,
        firstName: booking.first_name,
        lastName: booking.last_name,
        email: booking.email,
        phone: booking.phone,
        planId: null,
        planName: null,
        lessonMode: null,
        amountDue: null,
        paymentMethod: booking.payment_method,
        status: booking.status,
      expiresAt:
        booking.status === "processing"
          ? new Date(new Date(booking.created_at).getTime() + 2 * 24 * 60 * 60 * 1000).toISOString()
          : null,
      createdAt: booking.created_at,
    })),
  };
}

async function findSlotByStartsAt(
  startsAt: string,
  mode: "modern" | "legacy",
) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return null;
  }

  const baseDate = new Date(startsAt);
  const from = new Date(baseDate.getTime() - 60 * 1000).toISOString();
  const to = new Date(baseDate.getTime() + 60 * 1000).toISOString();

  const query =
    mode === "modern"
      ? supabase
          .from("schedule_slots")
          .select("id, availability_status, starts_at")
          .gte("starts_at", from)
          .lte("starts_at", to)
          .maybeSingle()
      : supabase
          .from("schedule_slots")
          .select("id, starts_at")
          .gte("starts_at", from)
          .lte("starts_at", to)
          .maybeSingle();

  const result = await query;
  return result.data ?? null;
}

export async function listSchedule() {
  await cleanupExpiredBookings();
  const snapshot = await fetchScheduleFromSupabase();

  if (!snapshot) {
    return getScheduleSnapshot() as ScheduleView[];
  }

  return snapshot.slots.map((slot) => {
    const activeBooking = snapshot.bookings.find(
      (booking) =>
        booking.slotId === slot.id && (booking.status === "processing" || booking.status === "confirmed"),
    );

    return {
      id: slot.id,
      startsAt: slot.startsAt,
      createdAt: slot.createdAt,
      availabilityStatus: slot.availabilityStatus,
      blockedNote: slot.blockedNote,
      status:
        slot.availabilityStatus === "blocked"
          ? "blocked"
          : ((activeBooking?.status ?? "available") as "available" | "processing" | "confirmed"),
      booking: activeBooking
        ? {
            id: activeBooking.id,
            firstName: activeBooking.firstName,
            lastName: activeBooking.lastName,
            email: activeBooking.email,
            phone: activeBooking.phone,
            planId: activeBooking.planId,
            planName: activeBooking.planName,
            lessonMode: activeBooking.lessonMode,
            amountDue: activeBooking.amountDue,
            paymentMethod: activeBooking.paymentMethod,
            status: activeBooking.status as "processing" | "confirmed" | "cancelled",
            expiresAt: activeBooking.expiresAt,
            createdAt: activeBooking.createdAt,
          }
        : null,
    };
  });
}

export async function addScheduleSlot(input: {
  startsAt: string;
  availabilityStatus?: "available" | "blocked";
  blockedNote?: string | null;
}) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return createScheduleSlot(input);
  }

  const modernInsert = await supabase
    .from("schedule_slots")
    .insert({
      starts_at: input.startsAt,
      availability_status: input.availabilityStatus ?? "available",
      blocked_note: input.blockedNote ?? null,
    })
    .select("id, starts_at, created_at, availability_status, blocked_note")
    .single();

  if (!modernInsert.error && modernInsert.data) {
    return modernInsert.data;
  }

  const legacyInsert = await supabase
    .from("schedule_slots")
    .insert({ starts_at: input.startsAt })
    .select("id, starts_at, created_at")
    .single();

  if (!legacyInsert.error && legacyInsert.data) {
    return legacyInsert.data;
  }

  return createScheduleSlot(input);
}

export async function editScheduleSlot(
  slotId: string,
  input: {
    startsAt?: string;
    availabilityStatus?: "available" | "blocked";
    blockedNote?: string | null;
  },
) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return updateScheduleSlot(slotId, input);
  }

  const payload: Record<string, string | null> = {};
  if (input.startsAt) payload.starts_at = input.startsAt;
  if (input.availabilityStatus) payload.availability_status = input.availabilityStatus;
  if (input.blockedNote !== undefined) payload.blocked_note = input.blockedNote;

  const modernUpdate = await supabase
    .from("schedule_slots")
    .update(payload)
    .eq("id", slotId)
    .select("id, starts_at, created_at, availability_status, blocked_note")
    .single();

  if (!modernUpdate.error && modernUpdate.data) {
    return modernUpdate.data;
  }

  const legacyPayload: Record<string, string> = {};
  if (input.startsAt) legacyPayload.starts_at = input.startsAt;

  if (Object.keys(legacyPayload).length > 0) {
    const legacyUpdate = await supabase
      .from("schedule_slots")
      .update(legacyPayload)
      .eq("id", slotId)
      .select("id, starts_at, created_at")
      .single();

    if (!legacyUpdate.error && legacyUpdate.data) {
      return legacyUpdate.data;
    }
  }

  return updateScheduleSlot(slotId, input);
}

export async function removeScheduleSlot(slotId: string) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    deleteScheduleSlot(slotId);
    return;
  }

  const { error } = await supabase.from("schedule_slots").delete().eq("id", slotId);
  if (error) {
    deleteScheduleSlot(slotId);
  }
}

export async function addBooking(input: {
  slotId: string;
  startsAt?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  planId?: string;
  planName?: string;
  lessonMode?: string;
  amountDue?: string;
  paymentMethod: string;
}) {
  await cleanupExpiredBookings();
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return createBooking(input);
  }

  const schedule = await listSchedule();
  const slot =
    schedule.find((item) => item.id === input.slotId) ??
    schedule.find((item) => item.startsAt === input.startsAt) ??
    (input.startsAt
      ? schedule.find(
          (item) =>
            Math.abs(new Date(item.startsAt).getTime() - new Date(input.startsAt!).getTime()) <=
            60 * 1000,
        )
      : null);

  if (!slot) {
    return { error: "Horário não encontrado." };
  }

  if (slot.availabilityStatus === "blocked" || slot.status === "blocked") {
    return { error: "Este horário está indisponível." };
  }

  if (slot.booking && (slot.booking.status === "processing" || slot.booking.status === "confirmed")) {
    return { error: "Este horário já foi reservado." };
  }

  const modernInsert = await supabase
    .from("bookings")
    .insert({
      slot_id: slot.id,
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      phone: input.phone,
      plan_id: input.planId ?? null,
      plan_name: input.planName ?? null,
      lesson_mode: input.lessonMode ?? null,
      amount_due: input.amountDue ?? null,
      payment_method: input.paymentMethod,
      status: "processing",
      expires_at: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    })
    .select("id")
    .single();

  if (!modernInsert.error && modernInsert.data) {
    return { booking: modernInsert.data };
  }

  const legacyInsert = await supabase
    .from("bookings")
    .insert({
      slot_id: slot.id,
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      phone: input.phone,
      payment_method: input.paymentMethod,
      status: "processing",
    })
    .select("id")
    .single();

  if (!legacyInsert.error && legacyInsert.data) {
    return { booking: legacyInsert.data };
  }

  return createBooking(input);
}

export async function setBookingStatus(
  bookingId: string,
  status: "processing" | "confirmed" | "cancelled",
) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return updateBookingStatus(bookingId, status);
  }

  const modernUpdate = await supabase
    .from("bookings")
    .update({
      status,
      expires_at:
        status === "processing"
          ? new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
          : null,
    })
    .eq("id", bookingId)
    .select("id, status")
    .single();

  if (!modernUpdate.error && modernUpdate.data) {
    return modernUpdate.data;
  }

  const legacyUpdate = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", bookingId)
    .select("id, status")
    .single();

  if (!legacyUpdate.error && legacyUpdate.data) {
    return legacyUpdate.data;
  }

  return updateBookingStatus(bookingId, status);
}

export async function listAdminNotes() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return listAdminNotesFromStore() as AdminNoteView[];
  }

  const { data, error } = await supabase
    .from("admin_notes")
    .select("id, content, created_at")
    .order("created_at", { ascending: false });

  if (error || !data) {
    return listAdminNotesFromStore() as AdminNoteView[];
  }

  return data.map((note) => ({
    id: note.id,
    content: note.content,
    createdAt: note.created_at,
  }));
}

export async function addAdminNote(content: string) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return createAdminNote(content);
  }

  const { data, error } = await supabase
    .from("admin_notes")
    .insert({ content })
    .select("id, content, created_at")
    .single();

  if (error || !data) {
    return createAdminNote(content);
  }

  return data;
}

export async function removeAdminNote(noteId: string) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    deleteAdminNote(noteId);
    return;
  }

  const { error } = await supabase.from("admin_notes").delete().eq("id", noteId);

  if (error) {
    deleteAdminNote(noteId);
  }
}
