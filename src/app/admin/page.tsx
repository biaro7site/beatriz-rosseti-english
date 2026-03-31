import { AdminSchedulePanel } from "@/components/schedule/admin-schedule-panel";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

export default function AdminPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Painel da Beatriz"
        title="Controle sua agenda, disponibilidade e confirmações."
        description="Somente a Beatriz pode alterar horários, remover datas e confirmar o pagamento dos agendamentos."
      />
      <div className="mt-10">
        <AdminSchedulePanel />
      </div>
    </Container>
  );
}
