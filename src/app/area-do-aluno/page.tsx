import Link from "next/link";
import { cookies } from "next/headers";

import { StudentDashboard } from "@/components/dashboard/student-dashboard";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { StudentLogoutButton } from "@/components/student/student-logout-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  getStudentAuthState,
  STUDENT_REFRESH_COOKIE,
  STUDENT_SESSION_COOKIE,
} from "@/lib/student-auth";

export default async function AreaDoAlunoPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value;
  const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value;
  const { loggedIn, fullName } = await getStudentAuthState(accessToken, refreshToken);

  return (
    <Container className="py-16 sm:py-20">
      {loggedIn ? (
        <>
          <SectionHeading
            eyebrow="Área do aluno"
            title={`Olá${fullName ? `, ${fullName}` : ""}.`}
            description="Aqui você visualiza progresso, materiais, tarefas e o histórico da sua jornada com a Beatriz."
          />
          <div className="mt-6 flex justify-end">
            <StudentLogoutButton />
          </div>
          <div className="mt-10">
            <StudentDashboard />
          </div>
        </>
      ) : (
        <Card className="mx-auto max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
            Acesso necessário
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[--foreground]">
            Faça login para acessar a área do aluno.
          </h1>
          <p className="mt-4 text-sm leading-7 text-[--foreground-muted]">
            O acesso do aluno é separado do painel da Beatriz e libera progresso, materiais,
            tarefas e agendamento.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/login">
              <Button>Entrar como aluno</Button>
            </Link>
          </div>
        </Card>
      )}
    </Container>
  );
}
