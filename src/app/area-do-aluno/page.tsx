import { cookies } from "next/headers";

import { Container } from "@/components/site/container";
import { StudentAreaPageContent } from "@/components/site/student-area-page-content";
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
      <StudentAreaPageContent loggedIn={loggedIn} fullName={fullName} />
    </Container>
  );
}
