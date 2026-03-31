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

  await supabase
    .from("bookings")
    .update({ status: "cancelled", expires_at: null })
    .eq("status", "processing")
    .lt("expires_at", new Date().toISOString());
}

export async function listSchedule() {
  await cleanupExpiredBookings();
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return getScheduleSnapshot() as ScheduleView[];
  }

  const [{ data: slots, error: slotsError }, { data: bookings, error: bookingsError }] = await Promise.all([
    supabase
      .from("schedule_slots")
      .select("id, starts_at, created_at, availability_status, blocked_note")
      .order("starts_at", { ascending: true }),
    supabase
      .from("bookings")
      .select("id, slot_id, first_name, last_name, email, phone, payment_method, status, expires_at, created_at")
      .order("created_at", { ascending: false }),
  ]);

  if (slotsError || bookingsError || !slots || !bookings) {
    return getScheduleSnapshot() as ScheduleView[];
  }

  return slots.map((slot) => {
    const activeBooking = bookings.find(
      (booking) =>
        booking.slot_id === slot.id && (booking.status === "processing" || booking.status === "confirmed"),
    );

    return {
      id: slot.id,
      startsAt: slot.starts_at,
      createdAt: slot.created_at,
      availabilityStatus: slot.availability_status,
      blockedNote: slot.blocked_note,
      status:
        slot.availability_status === "blocked"
          ? "blocked"
          : ((activeBooking?.status ?? "available") as "available" | "processing" | "confirmed"),
      booking: activeBooking
        ? {
            id: activeBooking.id,
            firstName: activeBooking.first_name,
            lastName: activeBooking.last_name,
            email: activeBooking.email,
            phone: activeBooking.phone,
            paymentMethod: activeBooking.payment_method,
            status: activeBooking.status,
            expiresAt: activeBooking.expires_at,
            createdAt: activeBooking.created_at,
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

  const { data, error } = await supabase
    .from("schedule_slots")
    .insert({
      starts_at: input.startsAt,
      availability_status: input.availabilityStatus ?? "available",
      blocked_note: input.blockedNote ?? null,
    })
    .select("id, starts_at, created_at, availability_status, blocked_note")
    .single();

  if (error || !data) {
    return createScheduleSlot(input);
  }

  return data;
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

  const { data, error } = await supabase
    .from("schedule_slots")
    .update(payload)
    .eq("id", slotId)
    .select("id, starts_at, created_at, availability_status, blocked_note")
    .single();

  if (error || !data) {
    return updateScheduleSlot(slotId, input);
  }

  return data;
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
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  paymentMethod: string;
}) {
  await cleanupExpiredBookings();
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return createBooking(input);
  }

  const { data: slot } = await supabase
    .from("schedule_slots")
    .select("id, availability_status")
    .eq("id", input.slotId)
    .maybeSingle();

  if (!slot) {
    return { error: "Horário não encontrado." };
  }

  if (slot.availability_status === "blocked") {
    return { error: "Este horário está indisponível." };
  }

  const { data: existing } = await supabase
    .from("bookings")
    .select("id, status")
    .eq("slot_id", input.slotId)
    .in("status", ["processing", "confirmed"])
    .maybeSingle();

  if (existing) {
    return { error: "Este horário já foi reservado." };
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      slot_id: input.slotId,
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      phone: input.phone,
      payment_method: input.paymentMethod,
      status: "processing",
      expires_at: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    })
    .select("id")
    .single();

  if (error || !data) {
    return createBooking(input);
  }

  return { booking: data };
}

export async function setBookingStatus(
  bookingId: string,
  status: "processing" | "confirmed" | "cancelled",
) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return updateBookingStatus(bookingId, status);
  }

  const { data, error } = await supabase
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

  if (error || !data) {
    return updateBookingStatus(bookingId, status);
  }

  return data;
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
