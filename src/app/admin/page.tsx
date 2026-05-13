import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { Container } from "@/components/site/container";
import { AdminPageContent } from "@/components/site/admin-page-content";
import {
  getStudentAuthState,
  STUDENT_REFRESH_COOKIE,
  STUDENT_ROLE_COOKIE,
  STUDENT_SESSION_COOKIE,
} from "@/lib/student-auth";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value ?? null;
  const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value ?? null;
  const roleCookie = cookieStore.get(STUDENT_ROLE_COOKIE)?.value;
  const authState = await getStudentAuthState(accessToken, refreshToken);

  if (!authState.loggedIn) {
    redirect("/login?next=%2Fadmin");
  }

  if (authState.role !== "admin" && roleCookie !== "admin") {
    redirect("/area-do-aluno");
  }

  return (
    <Container className="py-16 sm:py-20">
      <AdminPageContent />
    </Container>
  );
}
