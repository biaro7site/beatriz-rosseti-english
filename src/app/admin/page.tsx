import type { Metadata } from "next";

import { AdminDashboard } from "@/components/dashboard/admin-dashboard";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Admin",
  description: "Painel administrativo básico para acompanhar leads, conversão e alunos ativos.",
};

export default function AdminPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Painel administrativo"
        title="Acompanhe os principais indicadores comerciais e operacionais."
        description="Página pensada como ponto de partida para evoluir um backoffice simples com Supabase."
      />
      <div className="mt-10">
        <AdminDashboard />
      </div>
    </Container>
  );
}
