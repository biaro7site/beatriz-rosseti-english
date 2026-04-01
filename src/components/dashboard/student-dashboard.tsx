"use client";

import { CalendarCheck2, CheckCircle2, Clock3, NotebookPen, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { useLanguage } from "@/components/site/language-provider";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type ScheduleItem = {
  id: string;
  startsAt: string;
  status: "available" | "blocked" | "processing" | "confirmed";
  booking: null | {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    planName: string | null;
    lessonMode: string | null;
    amountDue: string | null;
    paymentMethod: string;
    status: "processing" | "confirmed" | "cancelled";
    expiresAt: string | null;
    createdAt: string;
  };
};

type StudentNote = {
  id: string;
  content: string;
};

const DATE_TIME = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

const SHORT_DATE = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

function getStorageKey(email: string | null) {
  return `beatriz-student-notes:${email ?? "guest"}`;
}

export function StudentDashboard() {
  const { locale } = useLanguage();
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [studentEmail, setStudentEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState<StudentNote[]>([]);
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const [authResponse, scheduleResponse] = await Promise.all([
        fetch("/api/student-auth", { cache: "no-store", credentials: "include" }),
        fetch("/api/schedule", { cache: "no-store", credentials: "include" }),
      ]);

      const authData = (await authResponse.json()) as { email?: string | null };
      const scheduleData = (await scheduleResponse.json()) as { schedule?: ScheduleItem[] };

      if (!active) return;

      setStudentEmail(authData.email ?? null);
      setSchedule(scheduleData.schedule ?? []);
      setLoading(false);
    }

    void loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!studentEmail) {
      setNotes([]);
      return;
    }

    const saved = window.localStorage.getItem(getStorageKey(studentEmail));
    setNotes(saved ? (JSON.parse(saved) as StudentNote[]) : []);
  }, [studentEmail]);

  const studentBookings = useMemo(() => {
    if (!studentEmail) return [];

    return schedule.filter(
      (slot) =>
        slot.booking?.email?.toLowerCase() === studentEmail.toLowerCase() &&
        (slot.booking.status === "processing" || slot.booking.status === "confirmed"),
    );
  }, [schedule, studentEmail]);

  const confirmedBookings = useMemo(
    () => studentBookings.filter((slot) => slot.booking?.status === "confirmed"),
    [studentBookings],
  );

  const processingBookings = useMemo(
    () => studentBookings.filter((slot) => slot.booking?.status === "processing"),
    [studentBookings],
  );

  const nextConfirmed = useMemo(
    () =>
      confirmedBookings
        .filter((slot) => new Date(slot.startsAt).getTime() >= Date.now())
        .sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0] ?? null,
    [confirmedBookings],
  );

  const latestPlan = useMemo(
    () =>
      [...confirmedBookings]
        .sort((a, b) => b.startsAt.localeCompare(a.startsAt))[0]?.booking ?? null,
    [confirmedBookings],
  );

  useEffect(() => {
    if (!studentEmail) return;
    window.localStorage.setItem(getStorageKey(studentEmail), JSON.stringify(notes));
  }, [notes, studentEmail]);

  function addNote() {
    if (!newNote.trim()) return;

    setNotes((current) => [
      {
        id: crypto.randomUUID(),
        content: newNote.trim(),
      },
      ...current,
    ]);
    setNewNote("");
  }

  function removeNote(noteId: string) {
    setNotes((current) => current.filter((note) => note.id !== noteId));
  }

  const highlights =
    locale === "pt"
      ? [
          {
            label: "Aulas confirmadas",
            value: String(confirmedBookings.length),
            icon: CheckCircle2,
          },
          {
            label: "Próxima aula",
            value: nextConfirmed ? SHORT_DATE.format(new Date(nextConfirmed.startsAt)) : "Sem aula",
            icon: CalendarCheck2,
          },
          {
            label: "Reservas pendentes",
            value: String(processingBookings.length),
            icon: NotebookPen,
          },
          {
            label: "Horas confirmadas",
            value: `${confirmedBookings.length}h`,
            icon: Clock3,
          },
        ]
      : [
          {
            label: "Confirmed lessons",
            value: String(confirmedBookings.length),
            icon: CheckCircle2,
          },
          {
            label: "Next lesson",
            value: nextConfirmed ? SHORT_DATE.format(new Date(nextConfirmed.startsAt)) : "No lesson",
            icon: CalendarCheck2,
          },
          {
            label: "Pending bookings",
            value: String(processingBookings.length),
            icon: NotebookPen,
          },
          {
            label: "Confirmed hours",
            value: `${confirmedBookings.length}h`,
            icon: Clock3,
          },
        ];

  if (loading) {
    return (
      <Card className="text-sm text-[--foreground-muted]">
        {locale === "pt" ? "Carregando informações do aluno..." : "Loading student information..."}
      </Card>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[--foreground-muted]">{item.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-[--foreground]">{item.value}</p>
                </div>
                <div className="rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            {locale === "pt" ? "Horários e agendamentos" : "Schedule and bookings"}
          </p>
          <h3 className="mt-3 font-serif text-2xl text-[--foreground]">
            {locale === "pt"
              ? "Seus horários confirmados com a Beatriz"
              : "Your confirmed lessons with Beatriz"}
          </h3>
          <div className="mt-6 space-y-4">
            <div className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-5">
              <p className="font-medium text-[--foreground]">
                {locale === "pt" ? "Plano atual" : "Current plan"}
              </p>
              <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
                {latestPlan?.planName ??
                  (locale === "pt" ? "Nenhum plano confirmado ainda." : "No confirmed plan yet.")}
              </p>
              {latestPlan?.lessonMode ? (
                <p className="text-sm text-[--foreground-muted]">
                  {locale === "pt" ? "Formato" : "Format"}: {latestPlan.lessonMode}
                </p>
              ) : null}
              {latestPlan?.amountDue ? (
                <p className="text-sm text-[--foreground-muted]">
                  {locale === "pt" ? "Valor" : "Amount"}: {latestPlan.amountDue}
                </p>
              ) : null}
            </div>

            <div className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-5">
              <p className="font-medium text-[--foreground]">
                {locale === "pt" ? "Agendamentos confirmados" : "Confirmed bookings"}
              </p>
              {confirmedBookings.length === 0 ? (
                <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
                  {locale === "pt"
                    ? "Assim que a Beatriz confirmar uma aula, ela aparece aqui com data e horário."
                    : "As soon as Beatriz confirms a lesson, it will appear here with date and time."}
                </p>
              ) : (
                <ul className="mt-3 space-y-3 text-sm leading-6 text-[--foreground-muted]">
                  {confirmedBookings
                    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
                    .map((slot) => (
                      <li
                        key={slot.id}
                        className="rounded-[1.25rem] border border-[--border] bg-white p-4"
                      >
                        <p className="font-medium text-[--foreground]">
                          {DATE_TIME.format(new Date(slot.startsAt))}
                        </p>
                        {slot.booking?.planName ? <p>{slot.booking.planName}</p> : null}
                      </li>
                    ))}
                </ul>
              )}
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            {locale === "pt" ? "Recados do aluno" : "Student notes"}
          </p>
          <div className="mt-4 flex gap-3">
            <Input
              placeholder={locale === "pt" ? "Escreva um recado para você" : "Write a note to yourself"}
              value={newNote}
              onChange={(event) => setNewNote(event.target.value)}
            />
            <Button
              type="button"
              style={{ backgroundColor: "#6b4226", borderColor: "#6b4226", color: "#ffffff" }}
              onClick={addNote}
            >
              {locale === "pt" ? "Salvar" : "Save"}
            </Button>
          </div>
          <div className="mt-4 space-y-3">
            {notes.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-[--border] p-4 text-sm text-[--foreground-muted]">
                {locale === "pt"
                  ? "Use este espaço para anotar lembretes, dúvidas e metas da semana."
                  : "Use this area to save reminders, questions and weekly goals."}
              </div>
            ) : (
              notes.map((note) => (
                <div
                  key={note.id}
                  className="flex items-start justify-between gap-3 rounded-[1.5rem] border border-[--border] bg-[--surface] p-4"
                >
                  <p className="text-sm leading-6 text-[--foreground-muted]">{note.content}</p>
                  <button
                    type="button"
                    onClick={() => removeNote(note.id)}
                    className="rounded-full p-2 text-[--foreground-soft] transition hover:bg-white hover:text-[--foreground]"
                    aria-label={locale === "pt" ? "Remover recado" : "Remove note"}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
