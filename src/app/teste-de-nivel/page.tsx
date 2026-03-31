import type { Metadata } from "next";

import { LevelTestForm } from "@/components/forms/level-test-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Teste de nível",
  description: "Faça o teste de nível e receba um diagnóstico inicial para sua jornada com o inglês.",
};

export default function TesteDeNivelPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Teste de nível"
        title="Comece com mais clareza sobre o seu ponto de partida."
        description="Um teste objetivo ajuda a transformar curiosidade em lead qualificado e orienta a aula experimental."
        align="center"
      />
      <div className="mx-auto mt-10 max-w-4xl">
        <LevelTestForm />
      </div>
    </Container>
  );
}
