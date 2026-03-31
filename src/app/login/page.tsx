"use client";

import { LoginForm } from "@/components/forms/login-form";
import { Container } from "@/components/site/container";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";

export default function LoginPage() {
  const { locale } = useLanguage();

  return (
    <Container className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.9fr]">
        <Card className="bg-[linear-gradient(180deg,rgba(107,66,38,0.92),rgba(82,54,35,0.95))] text-white">
          <p className="text-sm uppercase tracking-[0.24em] text-white/65">
            {locale === "pt" ? "Área do aluno" : "Student area"}
          </p>
          <h1 className="mt-4 font-serif text-4xl">
            {locale === "pt"
              ? "Acompanhe progresso, materiais e tarefas."
              : "Track progress, materials and tasks."}
          </h1>
          <p className="mt-5 text-sm leading-7 text-white/80">
            {locale === "pt"
              ? "Neste espaço, o aluno acompanha o que foi trabalhado nas aulas, acessa materiais de apoio e mantém a rotina de estudos mais organizada."
              : "In this space, the student follows what was covered in class, accesses support materials and keeps a more organized study routine."}
          </p>
        </Card>
        <Card>
          <h2 className="font-serif text-3xl text-[--foreground]">
            {locale === "pt" ? "Entrar" : "Sign in"}
          </h2>
          <div className="mt-6">
            <LoginForm />
          </div>
        </Card>
      </div>
    </Container>
  );
}
