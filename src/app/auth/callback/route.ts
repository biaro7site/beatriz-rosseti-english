import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { getSupabaseAuthClient, getSupabaseServerClient } from "@/lib/supabase";
import { setStudentSessionCookies } from "@/lib/student-auth";

export async function GET(request: Request) {
  const authClient = getSupabaseAuthClient();

  if (!authClient) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? "/area-do-aluno";

  if (!code) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const { data, error } = await authClient.auth.exchangeCodeForSession(code);

  if (error || !data.session || !data.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  let fullName =
    typeof data.user.user_metadata?.full_name === "string"
      ? data.user.user_metadata.full_name
      : data.user.email?.split("@")[0] ?? "Aluno";

  const serverClient = getSupabaseServerClient();
  let role: "student" | "admin" = "student";
  if (serverClient) {
    const { data: profile } = await serverClient
      .from("profiles")
      .select("full_name, role")
      .eq("id", data.user.id)
      .maybeSingle();

    if (profile?.full_name) {
      fullName = profile.full_name;
    }

    if (profile?.role === "admin") {
      role = "admin";
    }
  }

  const cookieStore = await cookies();
  setStudentSessionCookies(cookieStore, data.session, fullName, role);

  return NextResponse.redirect(new URL(next, request.url));
}
