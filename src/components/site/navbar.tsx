"use client";

import Link from "next/link";
import { Globe2, Menu, X } from "lucide-react";
import { useState } from "react";

import { navigation, siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { locale, toggleLocale } = useLanguage();
  const labels = navLabels[locale];

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-[rgba(249,246,240,0.82)] backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[--brand-700] font-serif text-lg text-white">
            BR
          </div>
          <div>
            <p className="font-serif text-lg text-[--foreground]">{siteConfig.name}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[--foreground-soft]">
              {locale === "pt" ? "Inglês com estratégia" : "English with strategy"}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.slice(0, 8).map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[--foreground-muted] transition hover:text-[--foreground]"
            >
              {labels[index]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[--border] bg-white/80 px-4 text-sm font-medium text-[--foreground-muted] transition hover:-translate-y-1 hover:text-[--foreground]"
            aria-label={locale === "pt" ? "Mudar idioma" : "Change language"}
          >
            <Globe2 className="h-4 w-4" />
            {locale === "pt" ? "EN" : "PT"}
          </button>
          <Link href="/aula-experimental">
            <Button>{locale === "pt" ? "Agendar aula" : "Book lesson"}</Button>
          </Link>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[--border] bg-white/70 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={locale === "pt" ? "Abrir menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <div
        className={cn(
          "overflow-hidden border-t border-[--border] bg-[--surface-alt] transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-[70vh]" : "max-h-0",
        )}
      >
        <Container className="flex flex-col gap-3 py-5">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm text-[--foreground-muted] hover:bg-white hover:text-[--foreground]"
          >
            <Globe2 className="h-4 w-4" />
            {locale === "pt" ? "Mudar para inglês" : "Switch to Portuguese"}
          </button>
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-3 py-2 text-sm text-[--foreground-muted] hover:bg-white hover:text-[--foreground]"
              onClick={() => setOpen(false)}
            >
              {labels[index]}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
