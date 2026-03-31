"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Informe seu nome."),
  email: z.email("Informe um e-mail válido."),
  goal: z.string().min(8, "Conte um pouco mais sobre seu objetivo."),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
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
    setStatus(data.message ?? "Mensagem enviada com sucesso.");
    reset();
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Input placeholder="Nome completo" {...register("name")} />
          {errors.name ? <p className="mt-2 text-xs text-red-600">{errors.name.message}</p> : null}
        </div>
        <div>
          <Input placeholder="E-mail" {...register("email")} />
          {errors.email ? <p className="mt-2 text-xs text-red-600">{errors.email.message}</p> : null}
        </div>
      </div>
      <div>
        <Textarea
          placeholder="Quais são seus objetivos com o inglês? Conte também sua disponibilidade."
          {...register("goal")}
        />
        {errors.goal ? <p className="mt-2 text-xs text-red-600">{errors.goal.message}</p> : null}
      </div>
      <Button disabled={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Quero falar sobre minhas aulas"}
      </Button>
      {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
    </form>
  );
}
