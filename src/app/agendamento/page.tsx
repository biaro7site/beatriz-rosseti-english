import { PublicBookingCalendar } from "@/components/schedule/public-booking-calendar";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

export default function AgendamentoPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Agendamento"
        title="Escolha a data da sua primeira aula com a Beatriz."
        description="Veja os horários disponíveis, preencha seus dados e envie a reserva. O status começa como em processamento e muda para confirmado após o pagamento."
      />
      <div className="mt-10">
        <PublicBookingCalendar />
      </div>
    </Container>
  );
}
