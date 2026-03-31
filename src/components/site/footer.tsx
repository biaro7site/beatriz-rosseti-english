import Link from "next/link";

import { navigation, siteConfig } from "@/content/site";
import { Container } from "@/components/site/container";

export function Footer() {
  return (
    <footer className="border-t border-[--border] bg-[--surface-alt]">
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <h3 className="font-serif text-2xl text-[--foreground]">{siteConfig.name}</h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-[--foreground-muted]">
            Inglês com método, presença e acompanhamento. Um site preparado para
            conversão hoje e expansão para uma experiência completa de aluno amanhã.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            Navegação
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[--foreground-muted]">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[--foreground]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            Contato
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
