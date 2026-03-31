import type { Metadata } from "next";

import { LoginForm } from "@/components/forms/login-form";
import { Container } from "@/components/site/container";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Login",
  description: "Acesso da área do aluno com autenticação preparada para Supabase.",
};

export default function LoginPage() {
  return (
    <Container className="py-16 sm:py-20">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.9fr]">
        <Card className="bg-[linear-gradient(180deg,rgba(107,66,38,0.92),rgba(82,54,35,0.95))] text-white">
          <p className="text-sm uppercase tracking-[0.24em] text-white/65">Área do aluno</p>
          <h1 className="mt-4 font-serif text-4xl">Acompanhe progresso, materiais e tarefas.</h1>
          <p className="mt-5 text-sm leading-7 text-white/80">
            A estrutura já está pronta para autenticação com Supabase Auth e evolução futura
            para aulas gravadas, biblioteca e histórico mais robusto.
          </p>
        </Card>
        <Card>
          <h2 className="font-serif text-3xl text-[--foreground]">Entrar</h2>
          <div className="mt-6">
            <LoginForm />
          </div>
        </Card>
      </div>
    </Container>
  );
}
