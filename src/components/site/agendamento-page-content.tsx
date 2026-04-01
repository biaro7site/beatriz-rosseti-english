"use client";

import Link from "next/link";

import { PublicBookingCalendar } from "@/components/schedule/public-booking-calendar";
import { SectionHeading } from "@/components/site/section-heading";
import { useLanguage } from "@/components/site/language-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AgendamentoPageContent({ loggedIn }: { loggedIn: boolean }) {
  const { locale } = useLanguage();

  return (
    <>
      <SectionHeading
        eyebrow={locale === "pt" ? "Agendamento" : "Booking"}
        title={
          locale === "pt"
            ? "Escolha a data da sua aula com a Beatriz."
            : "Choose the date of your lesson with Beatriz."
        }
        description={
          locale === "pt"
            ? "Veja os horários organizados por dia, escolha um bloco livre de 1 hora e envie sua reserva. O horário fica em processamento até a confirmação do pagamento."
            : "See the slots organized by day, choose a free 1-hour block and send your booking request. The slot stays in processing until payment confirmation."
        }
      />
      <div className="mt-10">
        {loggedIn ? (
          <PublicBookingCalendar />
        ) : (
          <Card className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
              {locale === "pt" ? "Acesso necessário" : "Login required"}
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[--foreground]">
              {locale === "pt"
                ? "Faça login para abrir a agenda da Beatriz."
                : "Sign in to open Beatriz's booking calendar."}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[--foreground-muted]">
              {locale === "pt"
                ? "Para deixar o processo mais organizado, o calendário e a reserva de horário aparecem somente para quem já entrou na área do aluno."
                : "To keep the process organized, the calendar and lesson booking only appear for logged-in students."}
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/login?next=%2Fagendamento">
                <Button>{locale === "pt" ? "Entrar para agendar" : "Sign in to book"}</Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </>
  );
}
