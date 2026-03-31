"use client";

import Link from "next/link";

import { navigation, siteConfig } from "@/content/site";
import { Container } from "@/components/site/container";
import { useLanguage } from "@/components/site/language-provider";

const navLabels = {
  pt: navigation.map((item) => item.label),
  en: [
    "Home",
    "About",
    "Method",
    "Lessons",
    "First lesson",
    "Placement test",
    "Testimonials",
    "Blog",
    "Free materials",
    "FAQ",
    "Contact",
    "Login",
    "Student area",
  ],
} as const;

export function Footer() {
  const { locale } = useLanguage();
  const labels = navLabels[locale];

  return (
    <footer className="border-t border-[--border] bg-[--surface-alt]">
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <h3 className="font-serif text-2xl text-[--foreground]">{siteConfig.name}</h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-[--foreground-muted]">
            {locale === "pt"
              ? "Professora de inglês com foco em adultos, profissionais e adolescentes que buscam evolução consistente, comunicação mais segura e um caminho de estudo menos genérico."
              : "English teacher focused on adults, professionals and teenagers who want steady growth, more confident communication and a less generic learning path."}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            {locale === "pt" ? "Navegação" : "Navigation"}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[--foreground-muted]">
            {navigation.map((item, index) => (
              <Link key={item.href} href={item.href} className="hover:text-[--foreground]">
                {labels[index]}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            {locale === "pt" ? "Contato" : "Contact"}
          </p>
          <div className="mt-4 space-y-3 text-sm text-[--foreground-muted]">
            <p>{siteConfig.email}</p>
            <p>{siteConfig.instagram}</p>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="block hover:text-[--foreground]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
