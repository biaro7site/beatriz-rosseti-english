"use client";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";
import { faqs } from "@/content/site";

const faqTranslations = {
  en: [
    {
      question: "Are the lessons online or in person?",
      answer:
        "The main format is live online lessons, with digital resources, custom materials and continuous support.",
    },
    {
      question: "Is the first lesson free?",
      answer:
        "Yes. The first lesson works as a strategic meeting for assessment, goal alignment and recommendation of the ideal path.",
    },
    {
      question: "How long does it take to notice results?",
      answer:
        "It depends on frequency, goals and dedication outside class, but many students feel more confident within the first weeks.",
    },
    {
      question: "Do you offer preparation for interviews and travel?",
      answer:
        "Yes. There are specific paths for work, travel, interviews, presentations and academic contexts.",
    },
    {
      question: "Are materials included?",
      answer:
        "Yes. Students receive selected materials, tasks, feedback and access to an area with history and study path.",
    },
  ],
} as const;

export default function FaqPage() {
  const { locale } = useLanguage();
  const items = locale === "pt" ? faqs : faqTranslations.en;

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="FAQ"
        title={
          locale === "pt"
            ? "Tudo o que normalmente o aluno pergunta antes de começar."
            : "Everything students usually ask before getting started."
        }
        description={
          locale === "pt"
            ? "Aqui você encontra respostas diretas sobre aulas, formatos, materiais e primeiros passos com a Beatriz."
            : "Here you will find direct answers about lessons, formats, materials and the first steps with Beatriz."
        }
      />
      <div className="mt-10 grid gap-4">
        {items.map((item) => (
          <Card key={item.question}>
            <h2 className="text-lg font-semibold text-[--foreground]">{item.question}</h2>
            <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">{item.answer}</p>
          </Card>
        ))}
      </div>
    </Container>
  );
}
