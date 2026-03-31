"use client";

import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";
import { siteConfig } from "@/content/site";

export default function ContatoPage() {
  const { locale } = useLanguage();

  return (
    <Container className="py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow={locale === "pt" ? "Contato" : "Contact"}
            title={
              locale === "pt"
                ? "Fale sobre seus objetivos e receba uma orientação inicial."
                : "Share your goals and receive initial guidance."
            }
            description={
              locale === "pt"
                ? "O contato pode começar por formulário, WhatsApp ou agendamento da primeira aula."
                : "The conversation can start through the form, WhatsApp or by booking the first lesson."
            }
          />
          <div className="mt-8 space-y-4">
            <Card>
              <p className="text-sm text-[--foreground-muted]">
                {locale === "pt" ? "E-mail" : "Email"}
              </p>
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
                {locale === "pt" ? "Iniciar conversa" : "Start chatting"}
              </a>
            </Card>
          </div>
        </div>
        <Card>
          <h2 className="font-serif text-3xl text-[--foreground]">
            {locale === "pt" ? "Enviar mensagem" : "Send a message"}
          </h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </Card>
      </div>
    </Container>
  );
}
