import type { Session, User } from "@supabase/supabase-js";

import {
  getSupabaseAuthClient,
  getSupabaseServerClient,
  getSupabaseUserScopedClient,
} from "@/lib/supabase";

export const STUDENT_SESSION_COOKIE = "beatriz_student_access_token";
export const STUDENT_REFRESH_COOKIE = "beatriz_student_refresh_token";
export const STUDENT_NAME_COOKIE = "beatriz_student_name";
export const STUDENT_ROLE_COOKIE = "beatriz_student_role";

type StudentAuthState = {
  loggedIn: boolean;
  fullName: string | null;
  email: string | null;
  userId: string | null;
  role: "student" | "admin" | null;
  refreshedSession: Session | null;
};

function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  };
}

async function getProfileSnapshot(user: User, accessToken?: string | null) {
  const scopedClient = accessToken ? getSupabaseUserScopedClient(accessToken) : null;

  if (scopedClient) {
    const { data: profile } = await scopedClient
      .from("profiles")
      .select("full_name, role")
      .eq("id", user.id)
      .maybeSingle();

    if (profile) {
      return profile;
    }
  }

  const serverClient = getSupabaseServerClient();

  if (!serverClient) {
    return null;
  }

  const { data: profile } = await serverClient
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  return profile ?? null;
}

async function getStudentDisplayName(user: User, accessToken?: string | null) {
  const metadataName =
    typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null;

  const profile = await getProfileSnapshot(user, accessToken);

  return profile?.full_name ?? metadataName ?? user.email?.split("@")[0] ?? "Aluno";
}

async function getStudentRole(user: User, accessToken?: string | null) {
  const metadataRole = user.user_metadata?.role;

  if (metadataRole === "admin" || metadataRole === "student") {
    return metadataRole;
  }

  const profile = await getProfileSnapshot(user, accessToken);

  return profile?.role === "admin" ? "admin" : "student";
}

export async function getStudentAuthState(
  accessToken?: string | null,
  refreshToken?: string | null,
): Promise<StudentAuthState> {
  const authClient = getSupabaseAuthClient();

  if (!authClient) {
    return {
      loggedIn: false,
      fullName: null,
      email: null,
      userId: null,
      role: null,
      refreshedSession: null,
    };
  }

  let user: User | null = null;
  let refreshedSession: Session | null = null;

  if (accessToken) {
    const { data, error } = await authClient.auth.getUser(accessToken);

    if (!error) {
      user = data.user;
    }
  }

  if (!user && refreshToken) {
    const { data, error } = await authClient.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (!error && data.session?.user) {
      user = data.session.user;
      refreshedSession = data.session;
    }
  }

  if (!user) {
    return {
      loggedIn: false,
      fullName: null,
      email: null,
      userId: null,
      role: null,
      refreshedSession: null,
    };
  }

  return {
    loggedIn: true,
    fullName: await getStudentDisplayName(user, refreshedSession?.access_token ?? accessToken),
    email: user.email ?? null,
    userId: user.id,
    role: await getStudentRole(user, refreshedSession?.access_token ?? accessToken),
    refreshedSession,
  };
}

export function setStudentSessionCookies(
  cookieStore: {
    set: (name: string, value: string, options: ReturnType<typeof getCookieOptions>) => void;
  },
  session: Session,
  fullName: string,
  role: "student" | "admin",
) {
  const options = getCookieOptions();

  cookieStore.set(STUDENT_SESSION_COOKIE, session.access_token, options);
  cookieStore.set(STUDENT_REFRESH_COOKIE, session.refresh_token, options);
  cookieStore.set(STUDENT_NAME_COOKIE, fullName, options);
  cookieStore.set(STUDENT_ROLE_COOKIE, role, options);
}

export function clearStudentSessionCookies(cookieStore: {
  delete: (name: string) => void;
}) {
  cookieStore.delete(STUDENT_SESSION_COOKIE);
  cookieStore.delete(STUDENT_REFRESH_COOKIE);
  cookieStore.delete(STUDENT_NAME_COOKIE);
  cookieStore.delete(STUDENT_ROLE_COOKIE);
}
