import type { Metadata } from "next";

import { StudentDashboard } from "@/components/dashboard/student-dashboard";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Área do aluno",
  description: "Dashboard do aluno com progresso, materiais, tarefas e histórico.",
};

export default function AreaDoAlunoPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Área do aluno"
        title="Uma experiência que continua depois da aula."
        description="O dashboard abaixo simula a experiência premium de acompanhamento com progresso, materiais, tarefas e histórico."
      />
      <div className="mt-10">
        <StudentDashboard />
      </div>
    </Container>
  );
}
