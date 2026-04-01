"use client";

import { CalendarDays, CheckCircle2, Clock3, Loader2, NotebookText, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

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

type AdminNote = {
  id: string;
  content: string;
  createdAt: string;
};

type SelectedCell = {
  key: string;
  startsAt: string;
  dayLabel: string;
  timeLabel: string;
  weekend: boolean;
  slot: ScheduleItem | null;
};

const HOURS = Array.from({ length: 14 }, (_, index) => index + 8);
const DAY_LABEL = new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" });
const FULL_DATE = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" });
const TIME_FORMAT = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });
const DATE_TIME = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

function startOfWeek(baseDate: Date) {
  const day = baseDate.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const date = new Date(baseDate);
  date.setDate(baseDate.getDate() + diff);
  date.setHours(0, 0, 0, 0);
  return date;
}

function addDays(baseDate: Date, amount: number) {
  const next = new Date(baseDate);
  next.setDate(baseDate.getDate() + amount);
  return next;
}

function getSlotKey(date: Date, hour: number) {
  const localDate = new Date(date);
  localDate.setHours(hour, 0, 0, 0);
  return `${localDate.getFullYear()}-${String(localDate.getMonth() + 1).padStart(2, "0")}-${String(localDate.getDate()).padStart(2, "0")}-${String(hour).padStart(2, "0")}`;
}

function getSlotKeyFromIso(dateString: string) {
  const date = new Date(dateString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}-${String(date.getHours()).padStart(2, "0")}`;
}

function getIsoForCell(date: Date, hour: number) {
  const localDate = new Date(date);
  localDate.setHours(hour, 0, 0, 0);
  return localDate.toISOString();
}

function formatCountdown(expiresAt: string | null) {
  if (!expiresAt) return "Sem expiração";

  const diff = new Date(expiresAt).getTime() - Date.now();

  if (diff <= 0) return "Expirando agora";

  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;

  if (days > 0) {
    return `${days}d ${hours}h restantes`;
  }

  return `${hours}h restantes`;
}

function getDayStatus(slots: ScheduleItem[], date: Date) {
  const dayKeyPrefix = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const daySlots = slots.filter((slot) => getSlotKeyFromIso(slot.startsAt).startsWith(dayKeyPrefix));

  if (date.getDay() === 0 || date.getDay() === 6) {
    return "weekend";
  }

  if (daySlots.some((slot) => slot.status === "confirmed")) return "confirmed";
  if (daySlots.some((slot) => slot.status === "processing")) return "processing";
  if (daySlots.some((slot) => slot.status === "blocked")) return "blocked";
  if (daySlots.some((slot) => slot.status === "available")) return "available";

  return "available";
}

function getMonthlyTone(status: ReturnType<typeof getDayStatus>) {
  if (status === "confirmed") return "bg-emerald-500 text-white";
  if (status === "processing") return "bg-amber-400 text-amber-950";
  if (status === "blocked" || status === "weekend") return "bg-slate-300 text-slate-700";
  return "bg-white text-[--foreground]";
}

export function AdminSchedulePanel() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [notes, setNotes] = useState<AdminNote[]>([]);
  const [canAccess, setCanAccess] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [selectedWeekStart, setSelectedWeekStart] = useState(() => startOfWeek(new Date()));
  const [selectedCell, setSelectedCell] = useState<SelectedCell | null>(null);
  const [blockedNote, setBlockedNote] = useState("");
  const [now, setNow] = useState(() => new Date());
  const [showMonthOverview, setShowMonthOverview] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  async function loadDashboard() {
    setLoading(true);

    const [scheduleResponse, notesResponse] = await Promise.all([
      fetch("/api/admin/schedule", { cache: "no-store" }),
      fetch("/api/admin/notes", { cache: "no-store" }),
    ]);

    if (scheduleResponse.status === 401 || notesResponse.status === 401) {
      setCanAccess(false);
      setLoading(false);
      return;
    }

    const scheduleData = (await scheduleResponse.json()) as { schedule?: ScheduleItem[] };
    const notesData = (await notesResponse.json()) as { notes?: AdminNote[] };

    setSchedule(scheduleData.schedule ?? []);
    setNotes(notesData.notes ?? []);
    setCanAccess(true);
    setLoading(false);
  }

  useEffect(() => {
    void loadDashboard();
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!selectedCell) return;
    setBlockedNote(selectedCell.slot?.blockedNote ?? "");
  }, [selectedCell]);

  const weekDays = useMemo(
    () => Array.from({ length: 7 }, (_, index) => addDays(selectedWeekStart, index)),
    [selectedWeekStart],
  );

  const slotMap = useMemo(() => {
    const map = new Map<string, ScheduleItem>();
    schedule.forEach((slot) => map.set(getSlotKeyFromIso(slot.startsAt), slot));
    return map;
  }, [schedule]);

  useEffect(() => {
    if (!selectedCell) return;

    const refreshedSlot = slotMap.get(selectedCell.key) ?? null;

    if (
      selectedCell.slot?.id !== refreshedSlot?.id ||
      selectedCell.slot?.status !== refreshedSlot?.status ||
      selectedCell.slot?.booking?.id !== refreshedSlot?.booking?.id ||
      selectedCell.slot?.booking?.status !== refreshedSlot?.booking?.status ||
      selectedCell.slot?.booking?.expiresAt !== refreshedSlot?.booking?.expiresAt
    ) {
      setSelectedCell((current) =>
        current
          ? {
              ...current,
              slot: refreshedSlot,
            }
          : current,
      );
    }
  }, [selectedCell, slotMap]);

  const pendingCount = useMemo(
    () => schedule.filter((slot) => slot.status === "processing").length,
    [schedule],
  );

  const confirmedCount = useMemo(
    () => schedule.filter((slot) => slot.status === "confirmed").length,
    [schedule],
  );

  const nextLesson = useMemo(() => {
    const future = schedule
      .filter((slot) => slot.status === "confirmed" && new Date(slot.startsAt).getTime() >= Date.now())
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt));

    if (future[0]) return future[0];

    return schedule
      .filter((slot) => slot.status === "processing" && new Date(slot.startsAt).getTime() >= Date.now())
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0] ?? null;
  }, [schedule]);

  const monthDays = useMemo(() => {
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return Array.from({ length: lastDay.getDate() }, (_, index) => new Date(now.getFullYear(), now.getMonth(), index + 1));
  }, [now]);

  function selectCell(day: Date, hour: number) {
    const key = getSlotKey(day, hour);
    const slot = slotMap.get(key) ?? null;
    setSelectedCell({
      key,
      startsAt: getIsoForCell(day, hour),
      dayLabel: FULL_DATE.format(day),
      timeLabel: `${String(hour).padStart(2, "0")}:00`,
      weekend: day.getDay() === 0 || day.getDay() === 6,
      slot,
    });
  }

  async function refreshScheduleFromResponse(response: Response) {
    if (response.status === 401) {
      setCanAccess(false);
      setStatusMessage("Seu acesso administrativo expirou.");
      return;
    }

    const data = (await response.json()) as { schedule?: ScheduleItem[]; message?: string };
    setSchedule(data.schedule ?? []);
    setStatusMessage(data.message ?? null);
  }

  async function createSlot(availabilityStatus: "available" | "blocked") {
    if (!selectedCell) return;

    const response = await fetch("/api/admin/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        startsAt: selectedCell.startsAt,
        availabilityStatus,
        blockedNote: availabilityStatus === "blocked" ? blockedNote || "Indisponível" : null,
      }),
    });

    await refreshScheduleFromResponse(response);
    await loadDashboard();
    selectCell(new Date(selectedCell.startsAt), new Date(selectedCell.startsAt).getHours());
  }

  async function updateSlot(availabilityStatus: "available" | "blocked") {
    if (!selectedCell?.slot) return;

    const response = await fetch("/api/admin/schedule", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slotId: selectedCell.slot.id,
        availabilityStatus,
        blockedNote: availabilityStatus === "blocked" ? blockedNote || "Indisponível" : null,
      }),
    });

    await refreshScheduleFromResponse(response);
    await loadDashboard();
    selectCell(new Date(selectedCell.startsAt), new Date(selectedCell.startsAt).getHours());
  }

  async function removeSlot() {
    if (!selectedCell?.slot || selectedCell.slot.booking) return;

    const response = await fetch("/api/admin/schedule", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slotId: selectedCell.slot.id }),
    });

    await refreshScheduleFromResponse(response);
    await loadDashboard();
    setSelectedCell(null);
  }

  async function updateBookingStatus(bookingId: string, status: "processing" | "confirmed" | "cancelled") {
    const response = await fetch("/api/admin/schedule", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, status }),
    });

    await refreshScheduleFromResponse(response);
    await loadDashboard();
  }

  async function addNote() {
    if (!newNote.trim()) return;
    setSavingNote(true);

    const response = await fetch("/api/admin/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: newNote.trim() }),
    });

    const data = (await response.json()) as { notes?: AdminNote[] };
    setNotes(data.notes ?? []);
    setNewNote("");
    setSavingNote(false);
  }

  async function removeNote(noteId: string) {
    const response = await fetch("/api/admin/notes", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ noteId }),
    });

    const data = (await response.json()) as { notes?: AdminNote[] };
    setNotes(data.notes ?? []);
  }

  if (loading) {
    return <Card>Carregando painel...</Card>;
  }

  if (!canAccess) {
    return (
      <Card className="text-center">
        <h2 className="font-serif text-3xl text-[--foreground]">Acesso administrativo</h2>
        <p className="mt-4 text-sm leading-7 text-[--foreground-muted]">
          Entre com a conta da Beatriz para abrir este painel. Somente perfis com papel de
          administrador podem alterar horários e confirmar pagamentos.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr_1fr]">
        <Card className="bg-[linear-gradient(135deg,rgba(107,66,38,0.94),rgba(82,54,35,0.98))] text-white">
          <p className="text-sm uppercase tracking-[0.22em] text-white/65">Agora</p>
          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-serif text-5xl">{TIME_FORMAT.format(now)}</p>
              <p className="mt-2 text-sm text-white/75">{FULL_DATE.format(now)}</p>
            </div>
            <Clock3 className="h-12 w-12 text-white/70" />
          </div>
        </Card>

        <Card>
          <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Próxima aula</p>
          <div className="mt-5 flex items-start justify-between gap-4">
            <div>
              <p className="font-serif text-3xl text-[--foreground]">
                {nextLesson ? DATE_TIME.format(new Date(nextLesson.startsAt)) : "Sem aula marcada"}
              </p>
              <p className="mt-2 text-sm text-[--foreground-muted]">
                {nextLesson
                  ? nextLesson.status === "confirmed"
                    ? "Já confirmada"
                    : `Pendente • ${formatCountdown(nextLesson.booking?.expiresAt ?? null)}`
                  : "Assim que um horário for confirmado, ele aparece aqui."}
              </p>
            </div>
            <CalendarDays className="mt-1 h-10 w-10 text-[--brand-700]" />
          </div>
        </Card>

        <Card>
          <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Resumo rápido</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-sm text-emerald-700">Confirmadas</p>
              <p className="mt-2 text-3xl font-semibold text-emerald-900">{confirmedCount}</p>
            </div>
            <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm text-amber-700">Pendentes</p>
              <p className="mt-2 text-3xl font-semibold text-amber-900">{pendingCount}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.45fr_0.95fr]">
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-4 border-b border-[--border] pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Agenda semanal</p>
              <h2 className="mt-3 font-serif text-4xl text-[--foreground]">Controle visual da semana</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[--foreground-muted]">
                Verde para aulas confirmadas, amarelo para pagamentos pendentes, branco para horários livres
                e cinza para indisponíveis, fins de semana ou bloqueios manuais.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="secondary" onClick={() => setSelectedWeekStart(addDays(selectedWeekStart, -7))}>
                Semana anterior
              </Button>
              <Button type="button" variant="secondary" onClick={() => setSelectedWeekStart(startOfWeek(new Date()))}>
                Semana atual
              </Button>
              <Button type="button" onClick={() => setShowMonthOverview(true)}>
                Ver mês
              </Button>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <div className="grid min-w-[920px] grid-cols-[88px_repeat(7,minmax(110px,1fr))] gap-3">
              <div />
              {weekDays.map((day) => (
                <div key={day.toISOString()} className="rounded-[1.5rem] bg-[--surface] px-3 py-4 text-center">
                  <p className="text-xs uppercase tracking-[0.18em] text-[--foreground-soft]">
                    {DAY_LABEL.format(day)}
                  </p>
                </div>
              ))}

              {HOURS.map((hour) => (
                <div key={hour} className="contents">
                  <div className="flex items-center justify-center text-sm font-medium text-[--foreground-muted]">
                    {String(hour).padStart(2, "0")}:00
                  </div>
                  {weekDays.map((day) => {
                    const key = getSlotKey(day, hour);
                    const slot = slotMap.get(key) ?? null;
                    const weekend = day.getDay() === 0 || day.getDay() === 6;
                    const isSelected = selectedCell?.key === key;

                    const tone = slot
                      ? slot.status === "confirmed"
                        ? "border-emerald-400 bg-emerald-100 text-emerald-950"
                        : slot.status === "processing"
                          ? "border-amber-300 bg-amber-100 text-amber-950"
                          : slot.status === "blocked"
                            ? "border-slate-300 bg-slate-200 text-slate-700"
                            : "border-[--border] bg-white text-[--foreground]"
                      : weekend
                        ? "border-slate-300 bg-slate-200 text-slate-500"
                        : "border-[--border] bg-white text-[--foreground]";

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => selectCell(day, hour)}
                        className={`min-h-[82px] rounded-[1.75rem] border p-3 text-left transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-30px_rgba(17,24,39,0.45)] ${tone} ${
                          isSelected ? "ring-2 ring-[--brand-500]" : ""
                        }`}
                      >
                        <p className="text-sm font-semibold">{String(hour).padStart(2, "0")}:00</p>
                        <p className="mt-2 text-xs">
                          {slot
                            ? slot.status === "confirmed"
                              ? "Confirmada"
                              : slot.status === "processing"
                                ? "Aguardando pagamento"
                                : slot.status === "blocked"
                                  ? "Indisponível"
                                  : "Livre"
                            : weekend
                              ? "Fim de semana"
                              : "Livre"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Detalhes do horário</p>
            {selectedCell ? (
              <div className="mt-5 space-y-5">
                <div>
                  <h3 className="font-serif text-3xl text-[--foreground]">{selectedCell.timeLabel}</h3>
                  <p className="mt-2 text-sm text-[--foreground-muted]">{selectedCell.dayLabel}</p>
                </div>

                {selectedCell.slot?.booking ? (
                  <div className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-4 text-sm leading-7 text-[--foreground-muted]">
                    <p className="font-medium text-[--foreground]">
                      {selectedCell.slot.booking.firstName} {selectedCell.slot.booking.lastName}
                    </p>
                    <p>{selectedCell.slot.booking.email}</p>
                    <p>{selectedCell.slot.booking.phone}</p>
                    {selectedCell.slot.booking.planName ? (
                      <p>Plano: {selectedCell.slot.booking.planName}</p>
                    ) : null}
                    {selectedCell.slot.booking.lessonMode ? (
                      <p>Formato: {selectedCell.slot.booking.lessonMode}</p>
                    ) : null}
                    {selectedCell.slot.booking.amountDue ? (
                      <p>Valor esperado: {selectedCell.slot.booking.amountDue}</p>
                    ) : null}
                    <p>Pagamento: {selectedCell.slot.booking.paymentMethod}</p>
                    {selectedCell.slot.booking.status === "processing" ? (
                      <p className="mt-2 text-amber-700">
                        Expira em: {formatCountdown(selectedCell.slot.booking.expiresAt)}
                      </p>
                    ) : null}
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button
                        type="button"
                        className="!bg-[--brand-700] !text-white hover:!bg-[--brand-800]"
                        style={{ backgroundColor: "#6b4226", borderColor: "#6b4226", color: "#ffffff" }}
                        onClick={() => void updateBookingStatus(selectedCell.slot!.booking!.id, "confirmed")}
                      >
                        Confirmar pagamento
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        className="!border-[--brand-300] !bg-white !text-[--foreground]"
                        style={{ backgroundColor: "#ffffff", borderColor: "#d6c1ad", color: "#1f2937" }}
                        onClick={() => void updateBookingStatus(selectedCell.slot!.booking!.id, "processing")}
                      >
                        Manter pendente
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        className="!border-[--brand-300] !bg-white !text-[--foreground]"
                        style={{ backgroundColor: "#ffffff", borderColor: "#d6c1ad", color: "#1f2937" }}
                        onClick={() => void updateBookingStatus(selectedCell.slot!.booking!.id, "cancelled")}
                      >
                        Cancelar reserva
                      </Button>
                    </div>
                  </div>
                ) : null}

                <div className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-4">
                  <label className="mb-2 block text-sm text-[--foreground-muted]">Observação do bloqueio</label>
                  <Input
                    placeholder="Ex.: feriado, compromisso pessoal, reunião escolar"
                    value={blockedNote}
                    onChange={(event) => setBlockedNote(event.target.value)}
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  {!selectedCell.slot ? (
                    <>
                      <Button
                        type="button"
                        style={{ backgroundColor: "#6b4226", borderColor: "#6b4226", color: "#ffffff" }}
                        onClick={() => void createSlot("available")}
                      >
                        Liberar horário
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        className="!border-[--brand-300] !bg-white !text-[--foreground]"
                        style={{ backgroundColor: "#ffffff", borderColor: "#d6c1ad", color: "#1f2937" }}
                        onClick={() => void createSlot("blocked")}
                      >
                        Marcar indisponível
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        type="button"
                        style={{ backgroundColor: "#6b4226", borderColor: "#6b4226", color: "#ffffff" }}
                        onClick={() => void updateSlot("available")}
                      >
                        Deixar livre
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        className="!border-[--brand-300] !bg-white !text-[--foreground]"
                        style={{ backgroundColor: "#ffffff", borderColor: "#d6c1ad", color: "#1f2937" }}
                        onClick={() => void updateSlot("blocked")}
                      >
                        Bloquear horário
                      </Button>
                      {!selectedCell.slot.booking ? (
                        <Button
                          type="button"
                          variant="secondary"
                          className="!border-[--brand-300] !bg-white !text-[--foreground]"
                          style={{ backgroundColor: "#ffffff", borderColor: "#d6c1ad", color: "#1f2937" }}
                          onClick={() => void removeSlot()}
                        >
                          Remover da agenda
                        </Button>
                      ) : null}
                    </>
                  )}
                </div>

                <p className="text-xs leading-6 text-[--foreground-soft]">
                  Um horário pendente fica bloqueado para outros alunos por até 2 dias. Se não for confirmado,
                  ele volta a ficar livre automaticamente.
                </p>
              </div>
            ) : (
              <p className="mt-5 text-sm leading-7 text-[--foreground-muted]">
                Clique em um bloco da agenda para liberar, bloquear, confirmar ou revisar uma reserva.
              </p>
            )}
          </Card>

          <Card>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Mural de recados</p>
                <h3 className="mt-3 font-serif text-3xl text-[--foreground]">Lembretes da Beatriz</h3>
              </div>
              <NotebookText className="h-8 w-8 text-[--brand-700]" />
            </div>
            <div className="mt-5 flex gap-3">
              <Input
                placeholder="Anotar um lembrete rápido"
                value={newNote}
                onChange={(event) => setNewNote(event.target.value)}
              />
              <Button
                type="button"
                style={{
                  backgroundColor: savingNote ? "#b89274" : "#6b4226",
                  borderColor: savingNote ? "#b89274" : "#6b4226",
                  color: "#ffffff",
                }}
                onClick={() => void addNote()}
                disabled={savingNote}
              >
                {savingNote ? <Loader2 className="h-4 w-4 animate-spin" /> : "Salvar"}
              </Button>
            </div>
            <div className="mt-5 space-y-3">
              {notes.length === 0 ? (
                <div className="rounded-[1.5rem] border border-dashed border-[--border] p-4 text-sm text-[--foreground-muted]">
                  Nenhum recado salvo ainda.
                </div>
              ) : (
                notes.map((note) => (
                  <div
                    key={note.id}
                    className="flex items-start justify-between gap-3 rounded-[1.5rem] border border-[--border] bg-[--surface] p-4"
                  >
                    <div>
                      <p className="text-sm leading-7 text-[--foreground]">{note.content}</p>
                      <p className="mt-1 text-xs text-[--foreground-soft]">
                        {DATE_TIME.format(new Date(note.createdAt))}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void removeNote(note.id)}
                      className="rounded-full p-2 text-[--foreground-soft] transition hover:bg-white hover:text-[--foreground]"
                      aria-label="Remover recado"
                    >
                      <XCircle className="h-5 w-5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>

      {statusMessage ? <p className="text-sm text-[--foreground-muted]">{statusMessage}</p> : null}

      {showMonthOverview ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(15,23,42,0.35)] p-6 backdrop-blur-sm">
          <Card className="max-h-[85vh] w-full max-w-5xl overflow-auto">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">Visão do mês</p>
                <h3 className="mt-3 font-serif text-3xl text-[--foreground]">
                  {new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(now)}
                </h3>
              </div>
              <Button type="button" variant="secondary" onClick={() => setShowMonthOverview(false)}>
                Fechar
              </Button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
              {monthDays.map((day) => {
                const status = getDayStatus(schedule, day);
                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    onClick={() => {
                      setSelectedWeekStart(startOfWeek(day));
                      setShowMonthOverview(false);
                    }}
                    className={`rounded-[1.75rem] border border-[--border] p-4 text-left transition hover:-translate-y-1 hover:shadow-[0_18px_40px_-32px_rgba(17,24,39,0.4)] ${getMonthlyTone(status)}`}
                  >
                    <p className="text-xs uppercase tracking-[0.16em]">{DAY_LABEL.format(day)}</p>
                    <p className="mt-3 font-serif text-3xl">{day.getDate()}</p>
                    <p className="mt-3 text-sm">
                      {status === "confirmed"
                        ? "Aulas confirmadas"
                        : status === "processing"
                          ? "Pagamentos pendentes"
                          : status === "blocked" || status === "weekend"
                            ? "Indisponível"
                            : "Horários livres"}
                    </p>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-[--foreground-muted]">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-2 text-emerald-800">
                <CheckCircle2 className="h-4 w-4" /> Confirmado
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-2 text-amber-900">
                <Clock3 className="h-4 w-4" /> Pendente
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-200 px-3 py-2 text-slate-700">
                <XCircle className="h-4 w-4" /> Indisponível
              </span>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
