import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { LoginPageContent } from "@/components/forms/login-page-content";
import {
  getStudentAuthState,
  STUDENT_REFRESH_COOKIE,
  STUDENT_ROLE_COOKIE,
  STUDENT_SESSION_COOKIE,
} from "@/lib/student-auth";

type LoginPageProps = {
  searchParams?: Promise<{ next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value ?? null;
  const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value ?? null;
  const roleCookie = cookieStore.get(STUDENT_ROLE_COOKIE)?.value;
  const authState = await getStudentAuthState(accessToken, refreshToken);
  const params = searchParams ? await searchParams : undefined;
  const safeNext = params?.next?.startsWith("/") ? params.next : null;

  if (authState.loggedIn) {
    redirect(
      authState.role === "admin" || roleCookie === "admin"
        ? "/admin"
        : safeNext ?? "/area-do-aluno",
    );
  }

  return <LoginPageContent />;
}
