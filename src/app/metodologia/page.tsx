"use client";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";
import { howItWorks } from "@/content/site";

export default function MetodologiaPage() {
  const { locale } = useLanguage();

  const localizedItems =
    locale === "pt"
      ? howItWorks
      : [
          {
            ...howItWorks[0],
            title: "1. Initial assessment",
            description: "You take the placement test, answer a short form and schedule the first lesson.",
          },
          {
            ...howItWorks[1],
            title: "2. First lesson",
            description: "We map goals, learning blocks and build a plan that fits your routine.",
          },
          {
            ...howItWorks[2],
            title: "3. Study plan",
            description: "You receive a suggested path, ideal frequency, materials and short-term goals.",
          },
          {
            ...howItWorks[3],
            title: "4. Ongoing support",
            description: "Each lesson generates feedback, tasks and recorded progress in the student area.",
          },
        ];

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow={locale === "pt" ? "Metodologia" : "Method"}
        title={
          locale === "pt"
            ? "Menos aula aleatória, mais progresso guiado por estratégia."
            : "Less random learning, more progress guided by strategy."
        }
        description={
          locale === "pt"
            ? "A metodologia combina diagnóstico, planejamento, prática aplicada e feedback estruturado."
            : "The method combines assessment, planning, applied practice and structured feedback."
        }
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {localizedItems.map((item) => {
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
