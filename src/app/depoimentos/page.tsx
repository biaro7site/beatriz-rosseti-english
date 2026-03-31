import type { Metadata } from "next";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { testimonials } from "@/content/site";

export const metadata: Metadata = {
  title: "Depoimentos",
  description: "Veja relatos de alunos e famílias sobre a experiência de aprender com a Beatriz.",
};

export default function DepoimentosPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Depoimentos"
        title="Resultados que reforçam confiança antes mesmo do primeiro contato."
        description="Relatos ajudam a posicionar autoridade e reduzem a distância entre interesse e decisão."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {testimonials.map((item) => (
          <Card key={item.name}>
            <p className="text-sm leading-7 text-[--foreground-muted]">“{item.quote}”</p>
            <div className="mt-5">
              <p className="font-semibold text-[--foreground]">{item.name}</p>
              <p className="text-sm text-[--foreground-soft]">{item.role}</p>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
