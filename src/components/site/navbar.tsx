"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { navigation, siteConfig } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/container";

export function Navbar() {
  const [open, setOpen] = useState(false);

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
              Inglês com estratégia
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.slice(0, 8).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[--foreground-muted] transition hover:text-[--foreground]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/aula-experimental">
            <Button>Agendar aula</Button>
          </Link>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[--border] bg-white/70 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Abrir menu"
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
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-3 py-2 text-sm text-[--foreground-muted] hover:bg-white hover:text-[--foreground]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
