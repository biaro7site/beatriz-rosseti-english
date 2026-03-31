import type { Metadata } from "next";

import { AdminDashboard } from "@/components/dashboard/admin-dashboard";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Admin",
  description: "Painel administrativo básico para acompanhar contatos, aulas experimentais e alunos ativos.",
};

export default function AdminPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Painel administrativo"
        title="Acompanhe os principais indicadores de contato, agenda e matrículas."
        description="Esta área reúne uma visão inicial do funcionamento comercial e operacional das aulas."
      />
      <div className="mt-10">
        <AdminDashboard />
      </div>
    </Container>
  );
}
