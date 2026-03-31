"use client";

import { StudentDashboard } from "@/components/dashboard/student-dashboard";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { useLanguage } from "@/components/site/language-provider";

export default function AreaDoAlunoPage() {
  const { locale } = useLanguage();

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow={locale === "pt" ? "Área do aluno" : "Student area"}
        title={
          locale === "pt"
            ? "Um espaço para acompanhar o aprendizado com mais clareza."
            : "A space to track learning with more clarity."
        }
        description={
          locale === "pt"
            ? "Aqui o aluno visualiza progresso, materiais, tarefas e o histórico da jornada com a Beatriz."
            : "Here the student can view progress, materials, tasks and the learning journey history with Beatriz."
        }
      />
      <div className="mt-10">
        <StudentDashboard />
      </div>
    </Container>
  );
}
