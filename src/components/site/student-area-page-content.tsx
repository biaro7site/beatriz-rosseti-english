"use client";

import Link from "next/link";

import { StudentDashboard } from "@/components/dashboard/student-dashboard";
import { SectionHeading } from "@/components/site/section-heading";
import { useLanguage } from "@/components/site/language-provider";
import { StudentLogoutButton } from "@/components/student/student-logout-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function StudentAreaPageContent({
  loggedIn,
  fullName,
}: {
  loggedIn: boolean;
  fullName: string | null;
}) {
  const { locale } = useLanguage();

  if (!loggedIn) {
    return (
      <Card className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
          {locale === "pt" ? "Acesso necessário" : "Login required"}
        </p>
        <h1 className="mt-4 font-serif text-4xl text-[--foreground]">
          {locale === "pt"
            ? "Faça login para acessar a área do aluno."
            : "Sign in to access the student area."}
        </h1>
        <p className="mt-4 text-sm leading-7 text-[--foreground-muted]">
          {locale === "pt"
            ? "O acesso do aluno é separado do painel da Beatriz e libera progresso, materiais, tarefas e agendamento."
            : "The student access is separate from Beatriz's admin panel and unlocks progress, materials, tasks and booking."}
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/login">
            <Button>{locale === "pt" ? "Entrar como aluno" : "Sign in as student"}</Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <>
      <SectionHeading
        eyebrow={locale === "pt" ? "Área do aluno" : "Student area"}
        title={`${locale === "pt" ? "Olá" : "Hello"}${fullName ? `, ${fullName}` : ""}.`}
        description={
          locale === "pt"
            ? "Aqui você visualiza progresso, materiais, tarefas e o histórico da sua jornada com a Beatriz."
            : "Here you can see your progress, materials, tasks and the history of your learning journey with Beatriz."
        }
      />
      <div className="mt-6 flex justify-end">
        <StudentLogoutButton />
      </div>
      <div className="mt-10">
        <StudentDashboard />
      </div>
    </>
  );
}
