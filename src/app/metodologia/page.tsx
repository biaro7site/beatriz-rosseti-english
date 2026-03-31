import type { Metadata } from "next";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { howItWorks } from "@/content/site";

export const metadata: Metadata = {
  title: "Metodologia",
  description: "Conheça a metodologia com diagnóstico, plano de estudo e acompanhamento contínuo.",
};

export default function MetodologiaPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Metodologia"
        title="Menos aula aleatória, mais progresso guiado por estratégia."
        description="A metodologia combina diagnóstico, planejamento, prática aplicada e feedback estruturado."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {howItWorks.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <div className="inline-flex rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-[--foreground]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">{item.description}</p>
            </Card>
          );
        })}
      </div>
    </Container>
  );
}
