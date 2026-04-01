"use client";

import { AdminSchedulePanel } from "@/components/schedule/admin-schedule-panel";
import { SectionHeading } from "@/components/site/section-heading";
import { useLanguage } from "@/components/site/language-provider";

export function AdminPageContent() {
  const { locale } = useLanguage();

  return (
    <>
      <SectionHeading
        eyebrow={locale === "pt" ? "Painel da Beatriz" : "Beatriz's panel"}
        title={
          locale === "pt"
            ? "Controle sua agenda, disponibilidade e confirmações."
            : "Manage your calendar, availability and confirmations."
        }
        description={
          locale === "pt"
            ? "Somente a Beatriz pode alterar horários, remover datas e confirmar o pagamento dos agendamentos."
            : "Only Beatriz can change time slots, remove dates and confirm booking payments."
        }
      />
      <div className="mt-10">
        <AdminSchedulePanel />
      </div>
    </>
  );
}
