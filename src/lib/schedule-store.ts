type SlotAvailabilityStatus = "available" | "blocked";
type BookingStatus = "processing" | "confirmed" | "cancelled";

export type ScheduleSlotRecord = {
  id: string;
  startsAt: string;
  createdAt: string;
  availabilityStatus: SlotAvailabilityStatus;
  blockedNote: string | null;
};

export type BookingRecord = {
  id: string;
  slotId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  planId: string | null;
  planName: string | null;
  lessonMode: string | null;
  amountDue: string | null;
  paymentMethod: string;
  status: BookingStatus;
  expiresAt: string | null;
  createdAt: string;
};

export type AdminNoteRecord = {
  id: string;
  content: string;
  createdAt: string;
};

type ScheduleStore = {
  slots: ScheduleSlotRecord[];
  bookings: BookingRecord[];
  notes: AdminNoteRecord[];
};

declare global {
  // eslint-disable-next-line no-var
  var __beatrizScheduleStore: ScheduleStore | undefined;
}

function createWeeklySlot(dayOffset: number, hour: number): ScheduleSlotRecord {
  const startsAt = new Date();
  startsAt.setDate(startsAt.getDate() + dayOffset);
  startsAt.setHours(hour, 0, 0, 0);

  return {
    id: crypto.randomUUID(),
    startsAt: startsAt.toISOString(),
    createdAt: new Date().toISOString(),
    availabilityStatus: "available",
    blockedNote: null,
  };
}

function createInitialStore(): ScheduleStore {
  return {
    slots: [createWeeklySlot(1, 14), createWeeklySlot(1, 15), createWeeklySlot(2, 19), createWeeklySlot(4, 10)],
    bookings: [],
    notes: [
      {
        id: crypto.randomUUID(),
        content: "Confirmar os pagamentos pendentes até o fim do dia.",
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

function getStore() {
  if (!global.__beatrizScheduleStore) {
    global.__beatrizScheduleStore = createInitialStore();
  }

  return global.__beatrizScheduleStore;
}

function isExpired(booking: BookingRecord) {
  return (
    booking.status === "processing" &&
    booking.expiresAt !== null &&
    new Date(booking.expiresAt).getTime() <= Date.now()
  );
}

export function expireProcessingBookings() {
  const store = getStore();

  store.bookings = store.bookings.map((booking) =>
    isExpired(booking)
      ? {
          ...booking,
          status: "cancelled",
          expiresAt: null,
        }
      : booking,
  );
}

export function getScheduleSnapshot() {
  const store = getStore();
  expireProcessingBookings();

  return store.slots
    .map((slot) => {
      const activeBooking = store.bookings
        .filter(
          (item) =>
            item.slotId === slot.id && (item.status === "processing" || item.status === "confirmed"),
        )
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];

      return {
        ...slot,
        booking: activeBooking ?? null,
        status:
          slot.availabilityStatus === "blocked"
            ? "blocked"
            : ((activeBooking?.status ?? "available") as
                | "available"
                | "blocked"
                | "processing"
                | "confirmed"),
      };
    })
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export function createScheduleSlot(input: {
  startsAt: string;
  availabilityStatus?: SlotAvailabilityStatus;
  blockedNote?: string | null;
}) {
  const store = getStore();
  const slot: ScheduleSlotRecord = {
    id: crypto.randomUUID(),
    startsAt: input.startsAt,
    createdAt: new Date().toISOString(),
    availabilityStatus: input.availabilityStatus ?? "available",
    blockedNote: input.blockedNote ?? null,
  };

  store.slots.push(slot);
  return slot;
}

export function updateScheduleSlot(
  slotId: string,
  input: {
    startsAt?: string;
    availabilityStatus?: SlotAvailabilityStatus;
    blockedNote?: string | null;
  },
) {
  const store = getStore();
  const slot = store.slots.find((item) => item.id === slotId);
  if (!slot) return null;
  if (input.startsAt) slot.startsAt = input.startsAt;
  if (input.availabilityStatus) slot.availabilityStatus = input.availabilityStatus;
  if (input.blockedNote !== undefined) slot.blockedNote = input.blockedNote;
  return slot;
}

export function deleteScheduleSlot(slotId: string) {
  const store = getStore();
  store.slots = store.slots.filter((item) => item.id !== slotId);
  store.bookings = store.bookings.filter((item) => item.slotId !== slotId);
}

export function createBooking(input: {
  slotId: string;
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
  const store = getStore();
  expireProcessingBookings();

  const slot = store.slots.find((item) => item.id === input.slotId);
  if (!slot) return { error: "Horário não encontrado." };
  if (slot.availabilityStatus === "blocked") {
    return { error: "Este horário está indisponível." };
  }

  const existingBooking = store.bookings.find(
    (item) =>
      item.slotId === input.slotId &&
      (item.status === "processing" || item.status === "confirmed"),
  );

  if (existingBooking) {
    return { error: "Este horário já foi reservado." };
  }

  const booking: BookingRecord = {
    id: crypto.randomUUID(),
    slotId: input.slotId,
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    phone: input.phone,
    planId: input.planId ?? null,
    planName: input.planName ?? null,
    lessonMode: input.lessonMode ?? null,
    amountDue: input.amountDue ?? null,
    paymentMethod: input.paymentMethod,
    status: "processing",
    expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  };

  store.bookings.push(booking);
  return { booking };
}

export function updateBookingStatus(bookingId: string, status: BookingStatus) {
  const store = getStore();
  const booking = store.bookings.find((item) => item.id === bookingId);
  if (!booking) return null;
  booking.status = status;
  booking.expiresAt = status === "processing" ? new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString() : null;
  return booking;
}

export function listAdminNotes() {
  return [...getStore().notes].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createAdminNote(content: string) {
  const store = getStore();
  const note = {
    id: crypto.randomUUID(),
    content,
    createdAt: new Date().toISOString(),
  };
  store.notes.push(note);
  return note;
}

export function deleteAdminNote(noteId: string) {
  const store = getStore();
  store.notes = store.notes.filter((note) => note.id !== noteId);
}
