"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ScheduleItem = {
  id: string;
  startsAt: string;
  status: "available" | "blocked" | "processing" | "confirmed";
  availabilityStatus: "available" | "blocked";
  blockedNote: string | null;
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

const paymentMethods = [
  { value: "pix", label: "Pix" },
  { value: "transferencia", label: "Transferência" },
  { value: "cartao", label: "Cartão" },
] as const;

type PaymentMethod = (typeof paymentMethods)[number]["value"];

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    weekday: "short",
  }).format(new Date(dateString));
}

function formatTime(dateString: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

export function PublicBookingCalendar() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string>("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    paymentMethod: PaymentMethod;
  }>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    paymentMethod: paymentMethods[0].value,
  });

  async function loadSchedule() {
    setLoading(true);
    const response = await fetch("/api/schedule", { cache: "no-store" });
    const data = (await response.json()) as { schedule?: ScheduleItem[] };
    setSchedule(data.schedule ?? []);
    setLoading(false);
  }

  useEffect(() => {
    void loadSchedule();
  }, []);

  const groupedSchedule = useMemo(() => {
    const groups = new Map<string, ScheduleItem[]>();

    schedule.forEach((item) => {
      const dateKey = item.startsAt.slice(0, 10);
      const existing = groups.get(dateKey) ?? [];
      existing.push(item);
      groups.set(dateKey, existing);
    });

    return Array.from(groups.entries());
  }, [schedule]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedSlotId) {
      setStatus("Selecione uma data e horário disponíveis.");
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const response = await fetch("/api/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slotId: selectedSlotId,
        ...form,
      }),
    });

    const data = (await response.json()) as { ok?: boolean; message?: string };
    setStatus(data.message ?? "Não foi possível concluir o agendamento.");

    if (data.ok) {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        paymentMethod: paymentMethods[0].value,
      });
      setSelectedSlotId("");
      await loadSchedule();
    }

    setSubmitting(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
          Agenda disponível
        </p>
        <h2 className="mt-4 font-serif text-4xl text-[--foreground]">
          Escolha uma data e um horário para sua primeira aula.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[--foreground-muted]">
          Depois de preencher o formulário, o horário fica como <strong>em processamento</strong>.
          Quando o pagamento for confirmado, a Beatriz altera o status para <strong>confirmado</strong>.
          Se o pagamento não for concluído em até 2 dias, o horário volta a ficar livre.
        </p>

        <div className="mt-8 space-y-5">
          {loading ? (
            <Card>Carregando agenda...</Card>
          ) : groupedSchedule.length === 0 ? (
            <Card>Nenhum horário disponível no momento.</Card>
          ) : (
            groupedSchedule.map(([dateKey, slots]) => (
              <Card key={dateKey}>
                <p className="text-lg font-semibold text-[--foreground]">
                  {formatDate(slots[0].startsAt)}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {slots.map((slot) => {
                    const isAvailable = slot.status === "available";
                    const isSelected = selectedSlotId === slot.id;

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => isAvailable && setSelectedSlotId(slot.id)}
                        disabled={!isAvailable}
                        className={`rounded-full border px-4 py-2 text-sm transition ${
                          isSelected
                            ? "border-[--brand-700] bg-[--brand-50] text-[--brand-700]"
                            : isAvailable
                              ? "border-[--border] bg-white hover:border-[--brand-400]"
                              : "cursor-not-allowed border-[--border] bg-[--surface] text-[--foreground-soft]"
                        }`}
                      >
                        {formatTime(slot.startsAt)}{" "}
                        {!isAvailable
                          ? slot.status === "processing"
                            ? "• em processamento"
                            : slot.status === "confirmed"
                              ? "• confirmado"
                              : "• indisponível"
                          : ""}
                      </button>
                    );
                  })}
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      <Card className="self-start">
        <h3 className="font-serif text-3xl text-[--foreground]">Reservar horário</h3>
        <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
          Preencha seus dados para enviar a reserva. A Beatriz fará a confirmação após o pagamento.
        </p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              placeholder="Nome"
              value={form.firstName}
              onChange={(event) => setForm((current) => ({ ...current, firstName: event.target.value }))}
            />
            <Input
              placeholder="Sobrenome"
              value={form.lastName}
              onChange={(event) => setForm((current) => ({ ...current, lastName: event.target.value }))}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              placeholder="E-mail"
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
            <Input
              placeholder="Telefone"
              value={form.phone}
              onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-[--foreground-muted]">Forma de pagamento</label>
            <select
              value={form.paymentMethod}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  paymentMethod: event.target.value as PaymentMethod,
                }))
              }
              className="flex h-12 w-full rounded-[1.5rem] border border-[--border] bg-white px-4 text-sm text-[--foreground] outline-none transition focus:border-[--brand-400]"
            >
              {paymentMethods.map((method) => (
                <option key={method.value} value={method.value}>
                  {method.label}
                </option>
              ))}
            </select>
          </div>
          {selectedSlotId ? (
            <p className="text-sm text-[--foreground-muted]">
              Horário escolhido:{" "}
              <span className="font-medium text-[--foreground]">
                {formatDate(schedule.find((item) => item.id === selectedSlotId)?.startsAt ?? "")} às{" "}
                {formatTime(schedule.find((item) => item.id === selectedSlotId)?.startsAt ?? "")}
              </span>
            </p>
          ) : (
            <p className="text-sm text-[--foreground-soft]">
              Escolha um horário no calendário ao lado.
            </p>
          )}
          <Button disabled={submitting}>{submitting ? "Enviando..." : "Reservar horário"}</Button>
          {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
        </form>
      </Card>
    </div>
  );
}
