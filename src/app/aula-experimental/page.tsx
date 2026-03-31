import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Aula experimental",
  description: "Agende uma aula experimental e receba um plano inicial de estudo.",
};

export default function AulaExperimentalPage() {
  return (
    <Container className="py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeading
            eyebrow="Aula experimental"
            title="Um primeiro encontro para diagnosticar, alinhar e orientar seu próximo passo."
            description="A aula experimental foi desenhada para ser útil mesmo antes da matrícula: ela organiza expectativa, identifica gargalos e mostra a melhor trilha."
          />
          <div className="mt-8 space-y-4">
            {[
              "Mapeamento de nível, objetivo e histórico com o inglês",
              "Avaliação de comunicação, repertório e confiança oral",
              "Recomendação de formato, frequência e materiais ideais",
            ].map((item) => (
              <Card key={item} className="text-sm leading-7 text-[--foreground-muted]">
                {item}
              </Card>
            ))}
          </div>
          <a
            href={siteConfig.calendly}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex text-sm font-medium text-[--brand-700]"
          >
            Ou clique aqui para abrir o link de agendamento
          </a>
        </div>
        <Card>
          <h2 className="font-serif text-3xl text-[--foreground]">Solicitar horário</h2>
          <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
            Preencha o formulário para receber contato e indicação do melhor formato de aula.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </Card>
      </div>
    </Container>
  );
}
