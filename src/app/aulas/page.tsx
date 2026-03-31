import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { lessonFormats } from "@/content/site";

export const metadata: Metadata = {
  title: "Aulas",
  description: "Veja os formatos de aula, públicos atendidos e proposta de valor da Beatriz Rosseti.",
};

export default function AulasPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Aulas"
        title="Formatos pensados para objetivos diferentes, com o mesmo padrão de cuidado."
        description="Escolha a modalidade mais aderente ao seu ritmo, fase de vida e meta com o inglês."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {lessonFormats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="flex h-full flex-col">
              <div className="inline-flex rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-[--foreground]">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-[--foreground-muted]">
                {item.description}
              </p>
              <p className="mt-5 text-sm text-[--foreground-soft]">{item.audience}</p>
              <p className="mt-1 text-lg font-semibold text-[--foreground]">{item.price}</p>
              <Link
                href="/contato"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[--brand-700]"
              >
                Solicitar proposta
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Card>
          );
        })}
      </div>
    </Container>
  );
}
