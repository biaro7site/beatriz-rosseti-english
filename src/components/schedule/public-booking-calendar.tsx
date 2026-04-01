"use client";

import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CreditCard,
  Lock,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { useLanguage } from "@/components/site/language-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getLessonModeOptions, getLessonPlan, lessonPlanDefinitions, type LessonModeId, type LessonPlanId } from "@/lib/lesson-plans";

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

const paymentMethods = [
  { value: "pix", label: "Pix" },
  { value: "transferencia", label: "Transferência" },
  { value: "cartao", label: "Cartão" },
] as const;

type PaymentMethod = (typeof paymentMethods)[number]["value"];

const MONTH_LABEL = new Intl.DateTimeFormat("pt-BR", {
  month: "long",
  year: "numeric",
});

const DATE_LABEL = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "2-digit",
  month: "2-digit",
});

const SHORT_DATE = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  weekday: "short",
});

const TIME_FORMAT = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
});

const WEEK_DAYS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

function getDayKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

function getDateFromKey(dayKey: string) {
  const [year, month, day] = dayKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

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

function getMonthDays(baseMonth: Date) {
  const firstDay = new Date(baseMonth.getFullYear(), baseMonth.getMonth(), 1);
  const lastDay = new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 0);
  const days: Date[] = [];

  for (let day = 1; day <= lastDay.getDate(); day += 1) {
    days.push(new Date(baseMonth.getFullYear(), baseMonth.getMonth(), day));
  }

  return { firstDay, days };
}

export function PublicBookingCalendar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale } = useLanguage();
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<LessonPlanId>("package-4");
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    lessonMode: LessonModeId;
    paymentMethod: PaymentMethod;
  }>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    lessonMode: "individual",
    paymentMethod: paymentMethods[0].value,
  });

  const selectedPlan = useMemo(() => getLessonPlan(selectedPlanId), [selectedPlanId]);
  const lessonModeOptions = useMemo(() => getLessonModeOptions(selectedPlanId), [selectedPlanId]);
  const selectedMode = useMemo(
    () => lessonModeOptions.find((option) => option.id === form.lessonMode) ?? lessonModeOptions[0] ?? null,
    [form.lessonMode, lessonModeOptions],
  );

  useEffect(() => {
    const planParam = searchParams.get("plan");
    if (planParam === "package-4" || planParam === "package-8" || planParam === "extra-lessons") {
      setSelectedPlanId(planParam);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!lessonModeOptions.some((option) => option.id === form.lessonMode)) {
      setForm((current) => ({
        ...current,
        lessonMode: lessonModeOptions[0]?.id ?? "individual",
      }));
    }
  }, [form.lessonMode, lessonModeOptions]);

  useEffect(() => {
    let active = true;

    async function loadStudentDefaults() {
      const response = await fetch("/api/student-auth", {
        cache: "no-store",
        credentials: "include",
      });
      const data = (await response.json()) as {
        loggedIn?: boolean;
        fullName?: string | null;
        email?: string | null;
      };

      if (!active || !data.loggedIn) return;

      const parts = (data.fullName ?? "").trim().split(/\s+/).filter(Boolean);
      const firstName = parts[0] ?? "";
      const lastName = parts.slice(1).join(" ");

      setForm((current) => ({
        ...current,
        firstName: current.firstName || firstName,
        lastName: current.lastName || lastName,
        email: current.email || data.email || "",
      }));
    }

    void loadStudentDefaults();

    return () => {
      active = false;
    };
  }, []);

  async function loadSchedule() {
    setLoading(true);
    const response = await fetch("/api/schedule", {
      cache: "no-store",
      credentials: "include",
    });
    const data = (await response.json()) as { schedule?: ScheduleItem[] };
    const nextSchedule = data.schedule ?? [];
    setSchedule(nextSchedule);

    if (!selectedDayKey && nextSchedule.length > 0) {
      setSelectedDayKey(nextSchedule[0].startsAt.slice(0, 10));
    }

    setLoading(false);
  }

  useEffect(() => {
    void loadSchedule();
  }, []);

  const groupedByDay = useMemo(() => {
    const groups = new Map<string, ScheduleItem[]>();

    schedule.forEach((item) => {
      const dayKey = item.startsAt.slice(0, 10);
      const current = groups.get(dayKey) ?? [];
      current.push(item);
      groups.set(dayKey, current.sort((a, b) => a.startsAt.localeCompare(b.startsAt)));
    });

    return groups;
  }, [schedule]);

  const { firstDay, days } = useMemo(() => getMonthDays(visibleMonth), [visibleMonth]);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const selectedDaySlots = selectedDayKey ? groupedByDay.get(selectedDayKey) ?? [] : [];
  const selectedSlot = schedule.find((item) => item.id === selectedSlotId) ?? null;
  const availableCount = useMemo(
    () => schedule.filter((slot) => slot.status === "available").length,
    [schedule],
  );

  function goToPreviousMonth() {
    setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1));
  }

  function goToNextMonth() {
    setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1));
  }

  function selectDay(dayKey: string) {
    setSelectedDayKey(dayKey);
    const firstAvailableSlot = (groupedByDay.get(dayKey) ?? []).find(
      (slot) => slot.status === "available",
    );
    setSelectedSlotId(firstAvailableSlot?.id ?? "");
    setStatus(null);
  }

  function selectPlan(planId: LessonPlanId) {
    setSelectedPlanId(planId);
    setStatus(null);
    router.replace(`/agendamento?plan=${planId}`, { scroll: false });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedSlotId || !selectedSlot) {
      setStatus("Selecione um horário disponível.");
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const response = await fetch("/api/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        slotId: selectedSlotId,
        startsAt: selectedSlot.startsAt,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
        planId: selectedPlan?.id,
        planName: selectedPlan?.title.pt,
        lessonMode: selectedMode?.label.pt ?? null,
        amountDue: selectedMode?.amountDue ?? null,
        paymentMethod: form.paymentMethod,
      }),
    });

    const data = (await response.json()) as { ok?: boolean; message?: string };
    setStatus(data.message ?? "Não foi possível concluir o agendamento.");

    if (data.ok) {
      await fetch("/api/student-auth", {
        cache: "no-store",
        credentials: "include",
      });
      setForm((current) => ({
        ...current,
        phone: "",
        lessonMode: lessonModeOptions[0]?.id ?? current.lessonMode,
        paymentMethod: paymentMethods[0].value,
      }));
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
          <h2 className="mt-4 font-serif text-4xl">Escolha um dia e depois um horário.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
            Primeiro selecione um dia no calendário mensal. Depois veja os horários livres desse dia
            logo abaixo e finalize sua reserva.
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
        <div className="space-y-6">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-[--brand-700]" />
                <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
                  Calendário mensal
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goToPreviousMonth}
                  className="rounded-full border border-[--border] p-2 transition hover:bg-[--surface]"
                  aria-label="Mês anterior"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <p className="min-w-[180px] text-center font-serif text-2xl text-[--foreground]">
                  {MONTH_LABEL.format(visibleMonth)}
                </p>
                <button
                  type="button"
                  onClick={goToNextMonth}
                  className="rounded-full border border-[--border] p-2 transition hover:bg-[--surface]"
                  aria-label="Próximo mês"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-7 gap-3">
              {WEEK_DAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs uppercase tracking-[0.18em] text-[--foreground-soft]"
                >
                  {day}
                </div>
              ))}

              {Array.from({ length: startOffset }).map((_, index) => (
                <div key={`empty-${index}`} />
              ))}

              {days.map((day) => {
                const dayKey = getDayKey(day);
                const slots = groupedByDay.get(dayKey) ?? [];
                const isSelected = selectedDayKey === dayKey;
                const hasAvailable = slots.some((slot) => slot.status === "available");
                const hasProcessing = slots.some((slot) => slot.status === "processing");
                const hasConfirmed = slots.some((slot) => slot.status === "confirmed");
                const isWeekend = day.getDay() === 0 || day.getDay() === 6;

                const tone = hasConfirmed
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : hasProcessing
                    ? "border-amber-300 bg-amber-50 text-amber-900"
                    : hasAvailable
                      ? "border-[--border] bg-white text-[--foreground]"
                      : isWeekend
                        ? "border-slate-300 bg-slate-100 text-slate-500"
                        : "border-[--border] bg-[--surface] text-[--foreground-soft]";

                return (
                  <button
                    key={dayKey}
                    type="button"
                    onClick={() => slots.length > 0 && selectDay(dayKey)}
                    disabled={slots.length === 0}
                    className={`min-h-[88px] rounded-[1.5rem] border p-3 text-left transition ${
                      slots.length > 0
                        ? "hover:-translate-y-1 hover:shadow-[0_18px_40px_-32px_rgba(17,24,39,0.4)]"
                        : "cursor-not-allowed"
                    } ${tone} ${isSelected ? "ring-2 ring-[--brand-500]" : ""}`}
                  >
                    <p className="text-lg font-semibold">{day.getDate()}</p>
                    <p className="mt-2 text-xs">
                      {hasConfirmed
                        ? "Confirmado"
                        : hasProcessing
                          ? "Pendente"
                          : hasAvailable
                            ? `${slots.filter((slot) => slot.status === "available").length} livres`
                            : slots.length > 0
                              ? "Indisponível"
                              : "Sem horários"}
                    </p>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
                  Horários do dia
                </p>
                <h3 className="mt-3 font-serif text-3xl text-[--foreground]">
                  {selectedDayKey ? DATE_LABEL.format(getDateFromKey(selectedDayKey)) : "Escolha um dia"}
                </h3>
              </div>
              {selectedDayKey ? (
                <span className="rounded-full bg-[--surface] px-4 py-2 text-sm text-[--foreground-muted]">
                  {selectedDaySlots.filter((slot) => slot.status === "available").length} livres
                </span>
              ) : null}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {selectedDaySlots.length === 0 ? (
                <div className="rounded-[1.5rem] border border-dashed border-[--border] p-5 text-sm text-[--foreground-muted]">
                  Selecione um dia no calendário para ver os horários disponíveis.
                </div>
              ) : (
                selectedDaySlots.map((slot) => {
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
                        isAvailable
                          ? "hover:-translate-y-1 hover:shadow-[0_18px_40px_-32px_rgba(17,24,39,0.4)]"
                          : "cursor-not-allowed"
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
                })
              )}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="font-serif text-3xl text-[--foreground]">
              {locale === "pt" ? "Finalizar reserva" : "Complete your booking"}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
              Preencha seus dados para enviar a solicitação e manter o horário bloqueado até a confirmação.
            </p>

            <div className="mt-5">
              <p className="text-sm uppercase tracking-[0.18em] text-[--foreground-soft]">
                {locale === "pt" ? "Plano escolhido" : "Selected plan"}
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {lessonPlanDefinitions.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => selectPlan(plan.id)}
                    className={`rounded-[1.5rem] border p-4 text-left transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-32px_rgba(17,24,39,0.25)] ${
                      selectedPlanId === plan.id
                        ? "border-[--brand-500] bg-[--brand-50] ring-2 ring-[--brand-400]"
                        : "border-[--border] bg-white"
                    }`}
                  >
                    <p className="font-medium text-[--foreground]">{plan.title[locale]}</p>
                    <p className="mt-2 text-xs text-[--foreground-muted]">
                      {getLessonModeOptions(plan.id)
                        .map((option) => `${option.label[locale]}: ${option.amountDue}`)
                        .join(" • ")}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-[1.5rem] bg-[--surface] p-4">
              <p className="text-sm uppercase tracking-[0.18em] text-[--foreground-soft]">
                Horário escolhido
              </p>
              {selectedSlot ? (
                <div className="mt-3">
                  <p className="font-serif text-2xl text-[--foreground]">
                    {SHORT_DATE.format(new Date(selectedSlot.startsAt))}
                  </p>
                  <p className="mt-1 text-sm text-[--foreground-muted]">
                    às {TIME_FORMAT.format(new Date(selectedSlot.startsAt))}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-[--foreground-soft]">
                  Escolha um dia no calendário e depois um horário.
                </p>
              )}
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  placeholder="Nome"
                  value={form.firstName}
                  disabled
                  onChange={(event) =>
                    setForm((current) => ({ ...current, firstName: event.target.value }))
                  }
                />
                <Input
                  placeholder="Sobrenome"
                  value={form.lastName}
                  disabled
                  onChange={(event) =>
                    setForm((current) => ({ ...current, lastName: event.target.value }))
                  }
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  placeholder="E-mail"
                  type="email"
                  value={form.email}
                  disabled
                  onChange={(event) =>
                    setForm((current) => ({ ...current, email: event.target.value }))
                  }
                />
                <Input
                  placeholder="Telefone"
                  value={form.phone}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, phone: event.target.value }))
                  }
                />
              </div>
              <div>
                <p className="mb-2 text-xs text-[--foreground-soft]">
                  Nome, sobrenome e e-mail foram preenchidos com a conta do aluno.
                </p>
                <label className="mb-2 block text-sm text-[--foreground-muted]">
                  {selectedPlan?.modeLabel[locale] ?? (locale === "pt" ? "Formato da aula" : "Lesson format")}
                </label>
                <select
                  value={form.lessonMode}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      lessonMode: event.target.value as LessonModeId,
                    }))
                  }
                  className="mb-4 flex h-12 w-full rounded-[1.5rem] border border-[--border] bg-white px-4 text-sm text-[--foreground] outline-none transition focus:border-[--brand-400]"
                >
                  {lessonModeOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label[locale]} • {option.amountDue}
                    </option>
                  ))}
                </select>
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
                <p className="font-medium text-[--foreground]">
                  {locale === "pt" ? "Resumo do plano" : "Plan summary"}
                </p>
                <p className="mt-2">
                  {selectedPlan
                    ? `${selectedPlan.title[locale]} • ${selectedMode?.label[locale] ?? ""} • ${selectedMode?.amountDue ?? ""}`
                    : ""}
                </p>
                <p className="mt-2">
                  O horário fica em processamento e bloqueado para outros alunos por até 2 dias. Assim
                  que o pagamento for confirmado, a Beatriz marca a aula como confirmada.
                </p>
              </div>
              <Button
                className="w-full !bg-[--brand-700] !text-white hover:!bg-[--brand-800]"
                disabled={submitting || !selectedSlot}
              >
                {submitting ? "Enviando..." : "Reservar horário"}
              </Button>
              {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
            </form>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 text-[--brand-700]" />
              <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
                Importante
              </p>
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
