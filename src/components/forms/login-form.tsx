"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/components/site/language-provider";

const schema = z.object({
  fullName: z.string().optional(),
  email: z.email("Informe um e-mail válido."),
  password: z.string().min(6, "Senha inválida."),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [resetStatus, setResetStatus] = useState<string | null>(null);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [sendingReset, setSendingReset] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale } = useLanguage();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setStatus(null);
    setResetStatus(null);

    const payload =
      mode === "signup"
        ? { ...values, mode: "signup" }
        : { email: values.email, password: values.password, mode: "login" };

    const authResponse = await fetch("/api/student-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await authResponse.json()) as {
      message?: string;
      ok?: boolean;
      redirectTo?: string;
      role?: "student" | "admin";
    };
    setStatus(data.message ?? null);

    if (data.ok) {
      const next = searchParams.get("next");
      const safeNext = next && next.startsWith("/") ? next : null;
      const target =
        data.role === "admin"
          ? "/admin"
          : safeNext ?? data.redirectTo ?? "/area-do-aluno";

      router.push(target);
      router.refresh();
    }
  }

  async function handleForgotPassword() {
    const email = getValues("email");

    if (!email) {
      setResetStatus(
        locale === "pt"
          ? "Digite seu e-mail para receber o link de redefinição."
          : "Enter your email to receive the reset link.",
      );
      return;
    }

    setSendingReset(true);
    setResetStatus(null);

    const response = await fetch("/api/student-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "forgot-password", email }),
    });

    const data = (await response.json()) as { message?: string };
    setResetStatus(data.message ?? null);
    setSendingReset(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex rounded-full border border-[--border] bg-[--surface] p-1">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`flex-1 rounded-full px-4 py-2 text-sm transition ${
            mode === "login"
              ? "border border-[--brand-700] bg-white text-[--brand-700] shadow-sm"
              : "border border-transparent text-[--foreground-muted]"
          }`}
        >
          {locale === "pt" ? "Entrar" : "Sign in"}
        </button>
        <button
          type="button"
          onClick={() => setMode("signup")}
          className={`flex-1 rounded-full px-4 py-2 text-sm transition ${
            mode === "signup"
              ? "border border-[--brand-700] bg-white text-[--brand-700] shadow-sm"
              : "border border-transparent text-[--foreground-muted]"
          }`}
        >
          {locale === "pt" ? "Cadastrar" : "Create account"}
        </button>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {mode === "signup" ? (
          <div>
            <Input
              placeholder={locale === "pt" ? "Nome completo" : "Full name"}
              {...register("fullName")}
            />
          </div>
        ) : null}
        <div>
          <Input placeholder={locale === "pt" ? "E-mail" : "Email"} {...register("email")} />
          {errors.email ? <p className="mt-2 text-xs text-red-600">{errors.email.message}</p> : null}
        </div>
        <div>
          <Input
            type="password"
            placeholder={locale === "pt" ? "Senha" : "Password"}
            {...register("password")}
          />
          {errors.password ? <p className="mt-2 text-xs text-red-600">{errors.password.message}</p> : null}
        </div>

        {mode === "login" ? (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-sm text-[--brand-700] transition hover:text-[--foreground]"
              disabled={sendingReset}
            >
              {sendingReset
                ? locale === "pt"
                  ? "Enviando..."
                  : "Sending..."
                : locale === "pt"
                  ? "Esqueci minha senha"
                  : "Forgot password"}
            </button>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-12 w-full items-center justify-center rounded-full border px-5 text-sm font-medium shadow-[0_18px_40px_-24px_rgba(17,24,39,0.7)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-100"
          style={{
            backgroundColor: isSubmitting ? "#b89274" : "#6b4226",
            borderColor: isSubmitting ? "#b89274" : "#6b4226",
            color: "#ffffff",
          }}
        >
          {isSubmitting
            ? locale === "pt"
              ? "Enviando..."
              : "Sending..."
            : mode === "login"
              ? locale === "pt"
                ? "Entrar na área do aluno"
                : "Enter the student area"
              : locale === "pt"
                ? "Criar conta de aluno"
                : "Create student account"}
        </button>
        <p className="text-xs text-[--foreground-soft]">
          {locale === "pt"
            ? "Alunos e administração usam este mesmo acesso. O sistema libera a área correta conforme o perfil da conta."
            : "Students and administration use this same access. The system opens the correct area according to the account role."}
        </p>
        {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
        {resetStatus ? <p className="text-sm text-[--foreground-muted]">{resetStatus}</p> : null}
      </form>
    </div>
  );
}
