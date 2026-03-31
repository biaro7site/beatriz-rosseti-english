"use client";

import { CalendarDays, CheckCircle2, Clock3, CreditCard, Lock } from "lucide-react";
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

const WEEKDAY_FORMAT = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "2-digit",
  month: "2-digit",
});

const DATE_LABEL = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  weekday: "short",
});

const TIME_FORMAT = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
});

function formatCountdown(expiresAt: string | null) {
  if (!expiresAt) return null;

  const diff = new Date(expiresAt).getTime() - Date.now();
  if (diff <= 0) return "Expirando agora";

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;

  if (days > 0) return `${days}d ${remainingHours}h`;
  return `${remainingHours}h`;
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

    return Array.from(groups.entries()).map(([dateKey, slots]) => ({
      dateKey,
      label: WEEKDAY_FORMAT.format(new Date(slots[0].startsAt)),
      slots,
    }));
  }, [schedule]);

  const selectedSlot = schedule.find((item) => item.id === selectedSlotId) ?? null;

  const availableCount = useMemo(
    () => schedule.filter((slot) => slot.status === "available").length,
    [schedule],
  );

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
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="bg-[linear-gradient(135deg,rgba(107,66,38,0.94),rgba(82,54,35,0.98))] text-white">
          <p className="text-sm uppercase tracking-[0.22em] text-white/65">Como funciona</p>
          <h2 className="mt-4 font-serif text-4xl">Reserve um horário com clareza.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
            Escolha um horário livre, envie seus dados e finalize a reserva. O horário fica
            bloqueado como pendente por até 2 dias, até a Beatriz confirmar o pagamento.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm">
              <CheckCircle2 className="h-4 w-4" /> {availableCount} horários livres
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm">
              <Lock className="h-4 w-4" /> bloqueio automático contra conflitos
            </span>
          </div>
        </Card>

        <Card>
          <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Legenda</p>
          <div className="mt-5 space-y-3 text-sm text-[--foreground-muted]">
            <div className="flex items-center gap-3 rounded-[1.25rem] bg-emerald-50 px-4 py-3 text-emerald-900">
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
              Confirmado
            </div>
            <div className="flex items-center gap-3 rounded-[1.25rem] bg-amber-50 px-4 py-3 text-amber-900">
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              Em processamento
            </div>
            <div className="flex items-center gap-3 rounded-[1.25rem] bg-slate-100 px-4 py-3 text-slate-700">
              <span className="h-3 w-3 rounded-full bg-slate-400" />
              Indisponível
            </div>
            <div className="flex items-center gap-3 rounded-[1.25rem] bg-white px-4 py-3 text-[--foreground]">
              <span className="h-3 w-3 rounded-full bg-white ring-1 ring-[--border]" />
              Livre para reservar
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <CalendarDays className="h-5 w-5 text-[--brand-700]" />
            <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Agenda da Beatriz</p>
          </div>

          {loading ? (
            <Card>Carregando agenda...</Card>
          ) : groupedSchedule.length === 0 ? (
            <Card>Nenhum horário disponível no momento.</Card>
          ) : (
            groupedSchedule.map((group) => (
              <Card key={group.dateKey}>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[--foreground]">{group.label}</h3>
                    <p className="mt-1 text-sm text-[--foreground-soft]">
                      Selecione um bloco branco para reservar.
                    </p>
                  </div>
                  <span className="rounded-full bg-[--surface] px-4 py-2 text-sm text-[--foreground-muted]">
                    {group.slots.filter((slot) => slot.status === "available").length} livres
                  </span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.slots.map((slot) => {
                    const isSelected = selectedSlotId === slot.id;
                    const isAvailable = slot.status === "available";
                    const tone =
                      slot.status === "confirmed"
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                        : slot.status === "processing"
                          ? "border-amber-300 bg-amber-50 text-amber-900"
                          : slot.status === "blocked"
                            ? "border-slate-300 bg-slate-100 text-slate-700"
                            : "border-[--border] bg-white text-[--foreground]";

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => isAvailable && setSelectedSlotId(slot.id)}
                        disabled={!isAvailable}
                        className={`rounded-[1.5rem] border p-4 text-left transition ${
                          isAvailable ? "hover:-translate-y-1 hover:shadow-[0_18px_40px_-32px_rgba(17,24,39,0.4)]" : "cursor-not-allowed"
                        } ${tone} ${isSelected ? "ring-2 ring-[--brand-500]" : ""}`}
                      >
                        <p className="text-lg font-semibold">{TIME_FORMAT.format(new Date(slot.startsAt))}</p>
                        <p className="mt-2 text-sm">
                          {slot.status === "available"
                            ? "Disponível"
                            : slot.status === "processing"
                              ? "Aguardando confirmação"
                              : slot.status === "confirmed"
                                ? "Já confirmado"
                                : slot.blockedNote ?? "Indisponível"}
                        </p>
                        {slot.status === "processing" ? (
                          <p className="mt-2 text-xs">
                            Libera em {formatCountdown(slot.booking?.expiresAt ?? null)}
                          </p>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </Card>
            ))
          )}
        </div>

        <div className="space-y-6">
          <Card className="sticky top-24">
            <h3 className="font-serif text-3xl text-[--foreground]">Finalizar reserva</h3>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
              Preencha seus dados para enviar a solicitação e manter o horário bloqueado até a confirmação.
            </p>

            <div className="mt-5 rounded-[1.5rem] bg-[--surface] p-4">
              <p className="text-sm uppercase tracking-[0.18em] text-[--foreground-soft]">Horário escolhido</p>
              {selectedSlot ? (
                <div className="mt-3">
                  <p className="font-serif text-2xl text-[--foreground]">
                    {DATE_LABEL.format(new Date(selectedSlot.startsAt))}
                  </p>
                  <p className="mt-1 text-sm text-[--foreground-muted]">
                    às {TIME_FORMAT.format(new Date(selectedSlot.startsAt))}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-[--foreground-soft]">
                  Escolha um horário na agenda ao lado para continuar.
                </p>
              )}
            </div>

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
                <label className="mb-2 flex items-center gap-2 text-sm text-[--foreground-muted]">
                  <CreditCard className="h-4 w-4" /> Forma de pagamento
                </label>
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
              <div className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-4 text-sm leading-7 text-[--foreground-muted]">
                <p className="font-medium text-[--foreground]">Depois da reserva</p>
                <p className="mt-2">
                  O horário fica em processamento e bloqueado para outros alunos por até 2 dias. Assim que o pagamento for confirmado, a Beatriz marca a aula como confirmada.
                </p>
              </div>
              <Button className="w-full" disabled={submitting || !selectedSlot}>
                {submitting ? "Enviando..." : "Reservar horário"}
              </Button>
              {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
            </form>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 text-[--brand-700]" />
              <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Importante</p>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[--foreground-muted]">
              <li>Os horários são de 1 hora.</li>
              <li>Reservas pendentes expiram automaticamente após 2 dias.</li>
              <li>Se um horário estiver em amarelo ou verde, ele já não pode mais ser escolhido.</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
