"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";
import { lessonFormats } from "@/content/site";
import { lessonPlanDefinitions } from "@/lib/lesson-plans";

export default function AulasPage() {
  const { locale } = useLanguage();

  const localizedItems =
    locale === "pt"
      ? lessonFormats.map((item) => ({
          title: item.title,
          description: item.description,
          audience: item.audience,
          cadence: item.cadence,
        }))
      : [
          {
            title: "4 lessons per month",
            description:
              "One lesson per week with a fixed schedule. Ideal for keeping consistency with a lighter and more organized routine.",
            audience: "Private or pair lessons",
            cadence: "4 monthly lessons",
          },
          {
            title: "8 lessons per month",
            description:
              "Two lessons per week with a fixed schedule. Great for students who want faster development and more rhythm.",
            audience: "Private or pair lessons",
            cadence: "8 monthly lessons",
          },
          {
            title: "Extra lessons",
            description:
              "Lessons without a package. You choose how many you want during the month and the schedule depends on availability.",
            audience: "Single extra lessons",
            cadence: "Flexible quantity",
          },
        ];

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow={locale === "pt" ? "Aulas" : "Lessons"}
        title={
          locale === "pt"
            ? "Três pacotes claros para escolher a frequência ideal."
            : "Three clear packages to choose the ideal lesson frequency."
        }
        description={
          locale === "pt"
            ? "Os planos abaixo mostram quantas aulas você terá no mês, como funciona o horário e os valores para individual, dupla ou aulas extras."
            : "The plans below show how many lessons you will have each month, how scheduling works and the prices for private, pair or extra lessons."
        }
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {lessonFormats.map((item, index) => {
          const Icon = item.icon;
          const targetHref = `/login?next=${encodeURIComponent(
            `/agendamento?plan=${lessonPlanDefinitions[index].id}`,
          )}`;
          return (
            <Link key={item.title} href={targetHref} className="block h-full">
              <Card className="flex h-full flex-col transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_28px_60px_-30px_rgba(15,23,42,0.18)]">
                <div className="inline-flex rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-[--foreground]">
                  {localizedItems[index].title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[--foreground-muted]">
                  {localizedItems[index].description}
                </p>
                <div className="mt-5 rounded-[1.5rem] border border-[--border] bg-[--surface] p-4">
                  <p className="text-sm text-[--foreground-soft]">{localizedItems[index].audience}</p>
                  <p className="mt-2 text-sm font-medium text-[--foreground-muted]">
                    {localizedItems[index].cadence}
                  </p>
                  <p className="mt-4 text-lg font-semibold text-[--foreground]">{item.individualPrice}</p>
                  {item.duoPrice ? (
                    <p className="mt-2 text-sm text-[--foreground-muted]">{item.duoPrice}</p>
                  ) : null}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[--brand-700]">
                  {locale === "pt" ? "Escolher este plano" : "Choose this plan"}
                  <ChevronRight className="h-4 w-4" />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}
