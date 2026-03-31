import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import "./globals.css";

import { BackToTop } from "@/components/site/back-to-top";
import { Footer } from "@/components/site/footer";
import { LanguageProvider } from "@/components/site/language-provider";
import { Navbar } from "@/components/site/navbar";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { siteConfig } from "@/content/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Beatriz Rosseti | Inglês com método, clareza e acompanhamento",
    template: "%s | Beatriz Rosseti",
  },
  description:
    "Aulas de inglês com estratégia personalizada, teste de nível, primeira aula e acompanhamento próximo.",
  openGraph: {
    title: "Beatriz Rosseti",
    description:
      "Conheça as aulas de inglês da Beatriz Rosseti, com método, clareza e acompanhamento real do progresso.",
    url: siteConfig.url,
    siteName: "Beatriz Rosseti",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="flex min-h-screen flex-col">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}
