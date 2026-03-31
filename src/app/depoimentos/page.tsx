"use client";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";
import { testimonials } from "@/content/site";

const testimonialTranslations = {
  en: {
    title: "Stories from students who found more clarity, method and consistency.",
    description:
      "These testimonials show how the experience with Beatriz appears in study routines and confidence when using English.",
    roles: ["Project Manager", "Intensive program student", "Teen student's mother"],
    quotes: [
      "It was the first time I felt my lessons had real direction. In four months I was already leading meetings in English with much more confidence.",
      "Beatriz balances warmth and high standards very well. My progress became visible because everything is followed up in such an organized way.",
      "My daughter finally became consistent. The lessons feel light, but there is method, support and a lot of clarity.",
    ],
  },
} as const;

export default function DepoimentosPage() {
  const { locale } = useLanguage();

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow={locale === "pt" ? "Depoimentos" : "Testimonials"}
        title={
          locale === "pt"
            ? "Relatos de alunos que encontraram mais clareza, método e constância."
            : testimonialTranslations.en.title
        }
        description={
          locale === "pt"
            ? "Esses depoimentos mostram como a experiência com a Beatriz aparece na rotina de estudos e na confiança para usar o inglês."
            : testimonialTranslations.en.description
        }
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <Card key={item.name}>
            <p className="text-sm leading-7 text-[--foreground-muted]">
              “{locale === "pt" ? item.quote : testimonialTranslations.en.quotes[index]}”
            </p>
            <div className="mt-5">
              <p className="font-semibold text-[--foreground]">{item.name}</p>
              <p className="text-sm text-[--foreground-soft]">
                {locale === "pt" ? item.role : testimonialTranslations.en.roles[index]}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
