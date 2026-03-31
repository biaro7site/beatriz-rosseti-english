"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const schema = z.object({
  name: z.string().min(2, "Informe seu nome."),
  email: z.email("Informe um e-mail válido."),
});

type FormValues = z.infer<typeof schema>;

export function LeadForm() {
  const [status, setStatus] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setStatus(null);
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    const data = (await response.json()) as { message?: string };
    setStatus(data.message ?? "Cadastro realizado com sucesso.");
    reset();
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
      <Input placeholder="Seu nome" {...register("name")} />
      {errors.name ? <p className="text-xs text-red-600">{errors.name.message}</p> : null}
      <Input placeholder="Seu melhor e-mail" {...register("email")} />
      {errors.email ? <p className="text-xs text-red-600">{errors.email.message}</p> : null}
      <Button className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Receber materiais e novidades"}
      </Button>
      {status ? <p className="text-sm text-[--foreground-muted]">{status}</p> : null}
    </form>
  );
}
