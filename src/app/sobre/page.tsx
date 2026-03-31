"use client";

import Image from "next/image";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";

export default function SobrePage() {
  const { locale } = useLanguage();

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow={locale === "pt" ? "Sobre a Beatriz" : "About Beatriz"}
        title={
          locale === "pt"
            ? "Ensino com escuta, método e atenção ao que realmente faz alguém avançar."
            : "Teaching with attention, method and focus on what truly helps someone move forward."
        }
        description={
          locale === "pt"
            ? "A proposta da Beatriz Rosseti une repertório, acolhimento e organização para construir uma jornada de aprendizagem sólida, clara e consistente."
            : "Beatriz Rosseti's approach combines knowledge, warmth and organization to build a solid, clear and consistent learning journey."
        }
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="min-h-[420px] bg-[linear-gradient(180deg,rgba(107,66,38,0.88),rgba(82,54,35,0.92))] text-white">
          <p className="text-sm uppercase tracking-[0.24em] text-white/65">
            {locale === "pt" ? "Perfil" : "Profile"}
          </p>
          <div className="mt-6 flex min-h-[320px] flex-col items-center justify-center gap-6 lg:flex-row lg:items-center lg:justify-center">
            <div className="relative h-44 w-44 shrink-0 overflow-hidden rounded-full border-4 border-white/25 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)]">
              <Image
                src="/profile.jpeg"
                alt="Beatriz Rosseti"
                fill
                className="object-cover"
                sizes="176px"
              />
            </div>
            <div className="max-w-sm text-center lg:text-left">
              <h2 className="font-serif text-4xl">Beatriz Rosseti</h2>
              <p className="mt-4 text-sm leading-7 text-white/80">
                {locale === "pt"
                  ? "Sou brasileira, tenho 28 anos, já trabalhei no Britanic, na Escola Americana e em outras escolas. Hoje ensino no Colégio Zuleide Constantino e continuo me dedicando a ajudar pessoas que querem dominar a língua inglesa."
                  : "I am Brazilian, 28 years old, and I have worked at Britanic, Escola Americana and other schools. Today I teach at Colégio Zuleide Constantino and I continue to dedicate myself to helping people who want to master the English language."}
              </p>
            </div>
          </div>
        </Card>
        <div className="grid gap-6">
          <Card>
            <h3 className="text-xl font-semibold text-[--foreground]">
              {locale === "pt" ? "Visão de ensino" : "Teaching vision"}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
              {locale === "pt"
                ? "O inglês não precisa ser apresentado como excesso de conteúdo, mas como estratégia de comunicação. Por isso, a jornada é construída com clareza de objetivo, sequência inteligente e sensação real de progresso."
                : "English should not be presented as an overload of content, but as a communication strategy. That is why the journey is built with clear goals, smart sequencing and a real sense of progress."}
            </p>
          </Card>
          <Card>
            <h3 className="text-xl font-semibold text-[--foreground]">
              {locale === "pt" ? "Como ela conduz as aulas" : "How she leads her lessons"}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
              {locale === "pt"
                ? "O foco está em criar uma rotina sustentável, com clareza de objetivo, prática aplicada e acompanhamento próximo para que o aluno perceba evolução de verdade no uso do inglês."
                : "The focus is on creating a sustainable routine, with clear goals, practical application and close support so that students can feel real progress in their use of English."}
            </p>
          </Card>
        </div>
      </div>
    </Container>
  );
}
