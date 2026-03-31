import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Beatriz Rosseti sobre aulas, horários e formatos disponíveis.",
};

export default function ContatoPage() {
  return (
    <Container className="py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contato"
            title="Fale sobre seus objetivos e receba uma orientação inicial."
            description="O contato pode começar por formulário, WhatsApp ou agendamento da aula experimental."
          />
          <div className="mt-8 space-y-4">
            <Card>
              <p className="text-sm text-[--foreground-muted]">E-mail</p>
              <p className="mt-2 font-medium text-[--foreground]">{siteConfig.email}</p>
            </Card>
            <Card>
              <p className="text-sm text-[--foreground-muted]">WhatsApp</p>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block font-medium text-[--foreground]"
              >
                Iniciar conversa
              </a>
            </Card>
          </div>
        </div>
        <Card>
          <h2 className="font-serif text-3xl text-[--foreground]">Enviar mensagem</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </Card>
      </div>
    </Container>
  );
}
