"use client";

import { LevelTestForm } from "@/components/forms/level-test-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { useLanguage } from "@/components/site/language-provider";

export default function TesteDeNivelPage() {
  const { locale } = useLanguage();

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow={locale === "pt" ? "Teste de nível" : "Placement test"}
        title={
          locale === "pt"
            ? "Comece com mais clareza sobre o seu ponto de partida."
            : "Start with more clarity about your current level."
        }
        description={
          locale === "pt"
            ? "Escolha a faixa etária, responda um teste mais completo e receba um resultado inicial para orientar a conversa com a Beatriz."
            : "Choose the age range, answer a more complete test and receive an initial result to guide your conversation with Beatriz."
        }
        align="center"
      />
      <div className="mx-auto mt-10 max-w-4xl">
        <LevelTestForm />
      </div>
    </Container>
  );
}
