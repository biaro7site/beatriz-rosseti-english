import type { Metadata } from "next";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça a história, a visão e o posicionamento da professora Beatriz Rosseti.",
};

export default function SobrePage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Sobre a Beatriz"
        title="Ensino com escuta, método e atenção ao que realmente faz alguém avançar."
        description="A proposta da Beatriz Rosseti une repertório, acolhimento e organização para construir uma experiência de aprendizagem sólida e sofisticada."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="min-h-[420px] bg-[linear-gradient(180deg,rgba(107,66,38,0.88),rgba(82,54,35,0.92))] text-white">
          <p className="text-sm uppercase tracking-[0.24em] text-white/65">Perfil</p>
          <h2 className="mt-4 font-serif text-4xl">Beatriz Rosseti</h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/80">
            Professora de inglês com foco em adultos, profissionais e adolescentes que
            buscam evolução consistente, comunicação mais segura e um caminho de estudo
            menos genérico.
          </p>
        </Card>
        <div className="grid gap-6">
          <Card>
            <h3 className="text-xl font-semibold text-[--foreground]">Visão de ensino</h3>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
              O inglês não precisa ser apresentado como excesso de conteúdo, mas como
              estratégia de comunicação. Por isso, a jornada é construída com clareza de
              objetivo, sequência inteligente e sensação real de progresso.
            </p>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold text-[--foreground]">Posicionamento</h3>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
              A proposta premium valoriza confiança, presença, rotina sustentável e uma
              estética profissional capaz de elevar a percepção de autoridade da marca.
            </p>
          </Card>
        </div>
      </div>
    </Container>
  );
}
