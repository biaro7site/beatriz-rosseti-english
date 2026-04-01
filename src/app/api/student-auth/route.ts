import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getSupabaseAuthClient, getSupabaseServerClient } from "@/lib/supabase";
import {
  clearStudentSessionCookies,
  getStudentAuthState,
  setStudentSessionCookies,
  STUDENT_NAME_COOKIE,
  STUDENT_REFRESH_COOKIE,
  STUDENT_ROLE_COOKIE,
  STUDENT_SESSION_COOKIE,
} from "@/lib/student-auth";

const schema = z.object({
  mode: z.enum(["login", "signup", "logout", "forgot-password", "update-password"]),
  email: z.email().optional(),
  password: z.string().min(6).optional(),
  fullName: z.string().min(3).optional(),
});

function getAuthRedirectUrl(request: Request) {
  const origin = request.headers.get("origin");

  if (origin) {
    return `${origin}/auth/callback?next=/reset-senha`;
  }

  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/reset-senha`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}/auth/callback?next=/reset-senha`;
  }

  return "http://localhost:3000/auth/callback?next=/reset-senha";
}

async function resolveProfileRole(userId: string): Promise<{
  role: "student" | "admin";
  fullName: string | null;
}> {
  const serverClient = getSupabaseServerClient();

  if (!serverClient) {
    return {
      role: "student" as const,
      fullName: null,
    };
  }

  const { data: profile } = await serverClient
    .from("profiles")
    .select("role, full_name")
    .eq("id", userId)
    .maybeSingle();

  return {
    role: profile?.role === "admin" ? "admin" : "student",
    fullName: profile?.full_name ?? null,
  };
}

export async function GET() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value;
  const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value;
  const roleCookie = cookieStore.get(STUDENT_ROLE_COOKIE)?.value;
  const authState = await getStudentAuthState(accessToken, refreshToken);

  if (!authState.loggedIn) {
    clearStudentSessionCookies(cookieStore);
  } else {
    const resolvedRole = authState.role ?? (roleCookie === "admin" ? "admin" : "student");

    if (authState.refreshedSession) {
      setStudentSessionCookies(
        cookieStore,
        authState.refreshedSession,
        authState.fullName ?? "Aluno",
        resolvedRole,
      );
    }

    return NextResponse.json({
      ok: true,
      loggedIn: true,
      fullName: authState.fullName,
      email: authState.email,
      role: resolvedRole,
    });
  }

  return NextResponse.json({
    ok: true,
    loggedIn: false,
    fullName: null,
    email: null,
    role: null,
  });
}

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: "Dados inválidos." }, { status: 400 });
  }

  if (parsed.data.mode === "logout") {
    clearStudentSessionCookies(cookieStore);
    return NextResponse.json({ ok: true });
  }

  const authClient = getSupabaseAuthClient();
  if (!authClient) {
    return NextResponse.json(
      { ok: false, message: "Supabase não configurado para autenticação." },
      { status: 500 },
    );
  }

  if (parsed.data.mode === "forgot-password") {
    if (!parsed.data.email) {
      return NextResponse.json(
        { ok: false, message: "Informe seu e-mail para redefinir a senha." },
        { status: 400 },
      );
    }

    const reset = await authClient.auth.resetPasswordForEmail(parsed.data.email, {
      redirectTo: getAuthRedirectUrl(request),
    });

    if (reset.error) {
      return NextResponse.json(
        { ok: false, message: reset.error.message ?? "Não foi possível enviar o e-mail." },
        { status: 400 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Enviamos um link para redefinir sua senha no e-mail informado.",
    });
  }

  if (parsed.data.mode === "update-password") {
    if (!parsed.data.password) {
      return NextResponse.json(
        { ok: false, message: "Informe a nova senha." },
        { status: 400 },
      );
    }

    const accessToken = cookieStore.get(STUDENT_SESSION_COOKIE)?.value;
    const refreshToken = cookieStore.get(STUDENT_REFRESH_COOKIE)?.value;
    const authState = await getStudentAuthState(accessToken, refreshToken);

    if (!authState.loggedIn || !authState.userId) {
      clearStudentSessionCookies(cookieStore);
      return NextResponse.json(
        { ok: false, message: "Seu link expirou. Solicite uma nova redefinição." },
        { status: 401 },
      );
    }

    const serverClient = getSupabaseServerClient();
    if (!serverClient) {
      return NextResponse.json(
        { ok: false, message: "Servidor sem acesso ao Supabase." },
        { status: 500 },
      );
    }

    const { error } = await serverClient.auth.admin.updateUserById(authState.userId, {
      password: parsed.data.password,
    });

    if (error) {
      return NextResponse.json(
        { ok: false, message: error.message ?? "Não foi possível atualizar a senha." },
        { status: 400 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Senha atualizada com sucesso. Agora você já pode entrar normalmente.",
    });
  }

  if (!parsed.data.email || !parsed.data.password) {
    return NextResponse.json(
      { ok: false, message: "Informe e-mail e senha." },
      { status: 400 },
    );
  }

  if (parsed.data.mode === "signup") {
    const signUp = await authClient.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: {
          full_name: parsed.data.fullName ?? parsed.data.email.split("@")[0],
        },
      },
    });

    if (signUp.error || !signUp.data.user) {
      return NextResponse.json(
        { ok: false, message: signUp.error?.message ?? "Não foi possível criar a conta." },
        { status: 400 },
      );
    }

    const fullName = parsed.data.fullName ?? parsed.data.email.split("@")[0];
    const serverClient = getSupabaseServerClient();
    if (serverClient) {
      await serverClient.from("profiles").upsert({
        id: signUp.data.user.id,
        full_name: fullName,
        role: "student",
      });
    }

    if (signUp.data.session) {
      setStudentSessionCookies(cookieStore, signUp.data.session, fullName, "student");
      return NextResponse.json({
        ok: true,
        message: "Conta criada com sucesso.",
        redirectTo: "/area-do-aluno",
        role: "student",
      });
    }

    cookieStore.set(STUDENT_NAME_COOKIE, fullName, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 10,
    });

    return NextResponse.json({
      ok: true,
      message: "Conta criada. Verifique seu e-mail para confirmar o acesso.",
      redirectTo: "/login",
      role: "student",
    });
  }

  const signIn = await authClient.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (signIn.error || !signIn.data.user || !signIn.data.session) {
    return NextResponse.json(
      { ok: false, message: signIn.error?.message ?? "Não foi possível entrar." },
      { status: 401 },
    );
  }

  const profile = await resolveProfileRole(signIn.data.user.id);
  const fullName =
    profile.fullName ??
    (typeof signIn.data.user.user_metadata.full_name === "string"
      ? signIn.data.user.user_metadata.full_name
      : signIn.data.user.email?.split("@")[0] ?? "Aluno");
  const role = profile.role;

  setStudentSessionCookies(cookieStore, signIn.data.session, fullName, role);

  return NextResponse.json({
    ok: true,
    message: "Acesso liberado com sucesso.",
    redirectTo: role === "admin" ? "/admin" : "/area-do-aluno",
    role,
  });
}
