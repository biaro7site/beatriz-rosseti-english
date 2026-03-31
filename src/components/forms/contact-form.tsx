"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/components/site/language-provider";

const schema = z.object({
  name: z.string().min(2, "Informe seu nome."),
  email: z.email("Informe um e-mail válido."),
  goal: z.string().min(8, "Conte um pouco mais sobre seu objetivo."),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const { locale } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setStatus(null);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = (await response.json()) as { message?: string };
    setStatus(
      data.message ??
        (locale === "pt" ? "Mensagem enviada com sucesso." : "Message sent successfully."),
    );
    reset();
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Input placeholder={locale === "pt" ? "Nome completo" : "Full name"} {...register("name")} />
          {errors.name ? <p className="mt-2 text-xs text-red-600">{errors.name.message}</p> : null}
        </div>
        <div>
          <Input placeholder={locale === "pt" ? "E-mail" : "Email"} {...register("email")} />
          {errors.email ? <p className="mt-2 text-xs text-red-600">{errors.email.message}</p> : null}
        </div>
      </div>
      <div>
        <Textarea
          placeholder={
            locale === "pt"
              ? "Quais são seus objetivos com o inglês? Conte também sua disponibilidade."
              : "What are your goals with English? Tell us about your availability as well."
          }
          {...register("goal")}
        />
        {errors.goal ? <p className="mt-2 text-xs text-red-600">{errors.goal.message}</p> : null}
      </div>
      <Button disabled={isSubmitting}>
        {isSubmitting
          ? locale === "pt"
            ? "Enviando..."
            : "Sending..."
          : locale === "pt"
            ? "Quero falar sobre minhas aulas"
            : "I want to talk about my lessons"}
      </Button>
      {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
    </form>
  );
}
