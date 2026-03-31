"use client";

import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";
import { siteConfig } from "@/content/site";

export default function AulaExperimentalPage() {
  const { locale } = useLanguage();

  const bullets =
    locale === "pt"
      ? [
          "Mapeamento de nível, objetivo e histórico com o inglês",
          "Avaliação de comunicação, repertório e confiança oral",
          "Recomendação de formato, frequência e materiais ideais",
        ]
      : [
          "Mapping of level, goals and learning background",
          "Assessment of communication, vocabulary and speaking confidence",
          "Recommendation of ideal format, lesson frequency and materials",
        ];

  return (
    <Container className="py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeading
            eyebrow={locale === "pt" ? "Primeira aula" : "First lesson"}
            title={
              locale === "pt"
                ? "Um primeiro encontro para diagnosticar, alinhar e orientar seu próximo passo."
                : "A first meeting to assess, align and guide your next step."
            }
            description={
              locale === "pt"
                ? "A primeira aula foi pensada para ser útil desde o início: ela organiza expectativa, identifica gargalos e mostra a melhor trilha."
                : "The first lesson is designed to be useful from the start: it sets expectations, identifies gaps and shows the best path forward."
            }
          />
          <div className="mt-8 space-y-4">
            {bullets.map((item) => (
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
            {locale === "pt"
              ? "Ou clique aqui para abrir o link de agendamento"
              : "Or click here to open the scheduling link"}
          </a>
        </div>
        <Card>
          <h2 className="font-serif text-3xl text-[--foreground]">
            {locale === "pt" ? "Solicitar horário" : "Request a time slot"}
          </h2>
          <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
            {locale === "pt"
              ? "Preencha o formulário para receber contato e indicação do melhor formato de aula."
              : "Fill out the form to receive a reply and guidance on the best lesson format for you."}
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </Card>
      </div>
    </Container>
  );
}
