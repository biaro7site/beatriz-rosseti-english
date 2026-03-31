import { getSupabaseServerClient } from "@/lib/supabase";
import {
  createBooking,
  createScheduleSlot,
  deleteScheduleSlot,
  getScheduleSnapshot,
  updateBookingStatus,
  updateScheduleSlot,
} from "@/lib/schedule-store";

export type ScheduleView = {
  id: string;
  startsAt: string;
  createdAt?: string;
  status: "available" | "processing" | "confirmed" | "cancelled";
  booking: null | {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    paymentMethod: string;
    status: "processing" | "confirmed" | "cancelled";
    createdAt: string;
  };
};

export async function listSchedule() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return getScheduleSnapshot() as ScheduleView[];
  }

  const { data, error } = await supabase
    .from("schedule_slots")
    .select(
      "id, starts_at, created_at, bookings(id, first_name, last_name, email, phone, payment_method, status, created_at)",
    )
    .order("starts_at", { ascending: true });

  if (error || !data) {
    return getScheduleSnapshot() as ScheduleView[];
  }

  return data.map((slot) => {
    const booking = Array.isArray(slot.bookings) ? slot.bookings[0] : null;
    return {
      id: slot.id,
      startsAt: slot.starts_at,
      createdAt: slot.created_at,
      status: booking?.status ?? "available",
      booking: booking
        ? {
            id: booking.id,
            firstName: booking.first_name,
            lastName: booking.last_name,
            email: booking.email,
            phone: booking.phone,
            paymentMethod: booking.payment_method,
            status: booking.status,
            createdAt: booking.created_at,
          }
        : null,
    } as ScheduleView;
  });
}

export async function addScheduleSlot(startsAt: string) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return createScheduleSlot(startsAt);
  }

  const { data, error } = await supabase
    .from("schedule_slots")
    .insert({ starts_at: startsAt })
    .select("id, starts_at, created_at")
    .single();

  if (error || !data) {
    return createScheduleSlot(startsAt);
  }

  return data;
}

export async function editScheduleSlot(slotId: string, startsAt: string) {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return updateScheduleSlot(slotId, startsAt);
  }

  const { data, error } = await supabase
    .from("schedule_slots")
    .update({ starts_at: startsAt })
    .eq("id", slotId)
    .select("id, starts_at, created_at")
    .single();

  if (error || !data) {
    return updateScheduleSlot(slotId, startsAt);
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
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return createBooking(input);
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
    .update({ status })
    .eq("id", bookingId)
    .select("id, status")
    .single();

  if (error || !data) {
    return updateBookingStatus(bookingId, status);
  }

  return data;
}
