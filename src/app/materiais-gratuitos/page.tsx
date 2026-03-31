import type { Metadata } from "next";

import { LeadForm } from "@/components/forms/lead-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { freeMaterials } from "@/content/site";

export const metadata: Metadata = {
  title: "Materiais gratuitos",
  description: "Página de captura para materiais ricos e construção de relacionamento com leads.",
};

export default function MateriaisPage() {
  return (
    <Container className="py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
        <div>
          <SectionHeading
            eyebrow="Materiais gratuitos"
            title="Materiais de valor para nutrir leads com uma percepção premium."
            description="Aqui o visitante troca contato por recursos que já demonstram o nível de cuidado da marca."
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
          <h2 className="font-serif text-3xl text-[--foreground]">Quero receber os materiais</h2>
          <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
            Cadastre seu nome e e-mail para entrar na lista e receber os conteúdos gratuitos.
          </p>
          <div className="mt-6">
            <LeadForm />
          </div>
        </Card>
      </div>
    </Container>
  );
}
