"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/components/site/language-provider";

const schema = z.object({
  email: z.email("Informe um e-mail válido."),
  password: z.string().min(6, "Senha inválida."),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const [status, setStatus] = useState<string | null>(null);
  const router = useRouter();
  const { locale } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    const response = await fetch("/api/demo-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = (await response.json()) as { message?: string; ok?: boolean };
    setStatus(data.message ?? null);

    if (data.ok) {
      router.push("/area-do-aluno");
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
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
      <Button className="w-full" disabled={isSubmitting}>
        {isSubmitting
          ? locale === "pt"
            ? "Entrando..."
            : "Signing in..."
          : locale === "pt"
            ? "Entrar na área do aluno"
            : "Enter the student area"}
      </Button>
      <p className="text-xs text-[--foreground-soft]">
        {locale === "pt"
          ? "Demo: use qualquer e-mail válido e senha com 6+ caracteres."
          : "Demo: use any valid email and a password with 6+ characters."}
      </p>
      {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
    </form>
  );
}
