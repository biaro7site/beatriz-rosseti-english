import type { Metadata } from "next";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { faqs } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Dúvidas frequentes sobre aulas, formato, materiais e processo de matrícula.",
};

export default function FaqPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="FAQ"
        title="Tudo o que normalmente o aluno pergunta antes de decidir."
        description="Uma página clara, elegante e direta ajuda a reduzir barreiras e melhora a conversão."
      />
      <div className="mt-10 grid gap-4">
        {faqs.map((item) => (
          <Card key={item.question}>
            <h2 className="text-lg font-semibold text-[--foreground]">{item.question}</h2>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">{item.answer}</p>
          </Card>
        ))}
      </div>
    </Container>
  );
}
