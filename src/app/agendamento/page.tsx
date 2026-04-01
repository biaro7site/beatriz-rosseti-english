import { cookies } from "next/headers";

import { AgendamentoPageContent } from "@/components/site/agendamento-page-content";
import { Container } from "@/components/site/container";
import { getStudentAuthState, STUDENT_REFRESH_COOKIE, STUDENT_SESSION_COOKIE } from "@/lib/student-auth";

export default async function AgendamentoPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value;
  const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value;
  const { loggedIn } = await getStudentAuthState(accessToken, refreshToken);

  return (
    <Container className="py-16 sm:py-20">
      <AgendamentoPageContent loggedIn={loggedIn} />
    </Container>
  );
}
