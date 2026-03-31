"use client";

import { LeadForm } from "@/components/forms/lead-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";
import { freeMaterials } from "@/content/site";

export default function MateriaisPage() {
  const { locale } = useLanguage();

  return (
    <Container className="py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
        <div>
          <SectionHeading
            eyebrow={locale === "pt" ? "Materiais gratuitos" : "Free materials"}
            title={
              locale === "pt"
                ? "Recursos para estudar melhor e chegar às aulas com mais segurança."
                : "Resources to study better and arrive at lessons with more confidence."
            }
            description={
              locale === "pt"
                ? "Aqui você encontra materiais pensados para apoiar a rotina de estudos e ampliar o contato com o inglês fora da aula."
                : "Here you will find materials designed to support your study routine and expand your contact with English outside class."
            }
          />
          <div className="mt-10 grid gap-4">
            {freeMaterials.map((item) => (
              <Card key={item.title}>
                <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
                  {item.format}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-[--foreground]">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
        <Card className="self-start">
          <h2 className="font-serif text-3xl text-[--foreground]">
            {locale === "pt" ? "Quero receber os materiais" : "I want to receive the materials"}
          </h2>
          <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
            {locale === "pt"
              ? "Cadastre seu nome e e-mail para receber os conteúdos gratuitos e acompanhar novidades da Beatriz."
              : "Enter your name and email to receive the free content and follow Beatriz's updates."}
          </p>
          <div className="mt-6">
            <LeadForm />
          </div>
        </Card>
      </div>
    </Container>
  );
}
