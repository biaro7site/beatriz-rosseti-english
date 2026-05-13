import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { Container } from "@/components/site/container";
import { StudentAreaPageContent } from "@/components/site/student-area-page-content";
import {
  getStudentAuthState,
  STUDENT_REFRESH_COOKIE,
  STUDENT_ROLE_COOKIE,
  STUDENT_SESSION_COOKIE,
} from "@/lib/student-auth";

export default async function AreaDoAlunoPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value ?? null;
  const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value ?? null;
  const roleCookie = cookieStore.get(STUDENT_ROLE_COOKIE)?.value;
  const { loggedIn, fullName, role } = await getStudentAuthState(accessToken, refreshToken);

  if (loggedIn && (role === "admin" || roleCookie === "admin")) {
    redirect("/admin");
  }

  return (
    <Container className="py-16 sm:py-20">
      <StudentAreaPageContent loggedIn={loggedIn} fullName={fullName} />
    </Container>
  );
}
