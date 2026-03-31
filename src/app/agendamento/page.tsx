import Link from "next/link";
import { cookies } from "next/headers";

import { PublicBookingCalendar } from "@/components/schedule/public-booking-calendar";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getStudentAuthState, STUDENT_REFRESH_COOKIE, STUDENT_SESSION_COOKIE } from "@/lib/student-auth";

export default async function AgendamentoPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value;
  const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value;
  const { loggedIn } = await getStudentAuthState(accessToken, refreshToken);

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Agendamento"
        title="Escolha a data da sua primeira aula com a Beatriz."
        description="Veja os horários organizados por dia, escolha um bloco livre de 1 hora e envie sua reserva. O horário fica em processamento até a confirmação do pagamento."
      />
      <div className="mt-10">
        {loggedIn ? (
          <PublicBookingCalendar />
        ) : (
          <Card className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
              Acesso necessário
            </p>
            <h2 className="mt-4 font-serif text-4xl text-[--foreground]">
              Faça login para abrir a agenda da Beatriz.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[--foreground-muted]">
              Para deixar o processo mais organizado, o calendário e a reserva de horário
              aparecem somente para quem já entrou na área do aluno.
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/login">
                <Button>Entrar para agendar</Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </Container>
  );
}
