type ScheduleStatus = "available" | "processing" | "confirmed" | "cancelled";

export type ScheduleSlotRecord = {
  id: string;
  startsAt: string;
  createdAt: string;
};

export type BookingRecord = {
  id: string;
  slotId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  paymentMethod: string;
  status: Exclude<ScheduleStatus, "available">;
  createdAt: string;
};

type ScheduleStore = {
  slots: ScheduleSlotRecord[];
  bookings: BookingRecord[];
};

declare global {
  // eslint-disable-next-line no-var
  var __beatrizScheduleStore: ScheduleStore | undefined;
}

function createInitialStore(): ScheduleStore {
  const now = new Date();
  const baseDays = [1, 2, 4, 6, 8, 9];
  const slots = baseDays.map((offset, index) => {
    const startsAt = new Date(now);
    startsAt.setDate(now.getDate() + offset);
    startsAt.setHours(index % 2 === 0 ? 14 : 19, 0, 0, 0);

    return {
      id: crypto.randomUUID(),
      startsAt: startsAt.toISOString(),
      createdAt: new Date().toISOString(),
    };
  });

  return {
    slots,
    bookings: [],
  };
}

function getStore() {
  if (!global.__beatrizScheduleStore) {
    global.__beatrizScheduleStore = createInitialStore();
  }

  return global.__beatrizScheduleStore;
}

export function getScheduleSnapshot() {
  const store = getStore();

  return store.slots
    .map((slot) => {
      const booking = store.bookings.find((item) => item.slotId === slot.id);
      return {
        ...slot,
        booking,
        status: (booking?.status ?? "available") as ScheduleStatus,
      };
    })
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export function createScheduleSlot(startsAt: string) {
  const store = getStore();
  const slot: ScheduleSlotRecord = {
    id: crypto.randomUUID(),
    startsAt,
    createdAt: new Date().toISOString(),
  };

  store.slots.push(slot);
  return slot;
}

export function updateScheduleSlot(slotId: string, startsAt: string) {
  const store = getStore();
  const slot = store.slots.find((item) => item.id === slotId);
  if (!slot) return null;
  slot.startsAt = startsAt;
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
  paymentMethod: string;
}) {
  const store = getStore();
  const slot = store.slots.find((item) => item.id === input.slotId);
  if (!slot) return { error: "Horário não encontrado." };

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
    paymentMethod: input.paymentMethod,
    status: "processing",
    createdAt: new Date().toISOString(),
  };

  store.bookings.push(booking);
  return { booking };
}

export function updateBookingStatus(
  bookingId: string,
  status: Exclude<ScheduleStatus, "available">,
) {
  const store = getStore();
  const booking = store.bookings.find((item) => item.id === bookingId);
  if (!booking) return null;
  booking.status = status;
  return booking;
}
