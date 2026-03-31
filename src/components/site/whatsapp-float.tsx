import { MessageCircleMore } from "lucide-react";

import { siteConfig } from "@/content/site";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#22c55e] text-white shadow-[0_20px_50px_-20px_rgba(34,197,94,0.8)] transition hover:scale-105"
      aria-label="Conversar no WhatsApp"
    >
      <MessageCircleMore className="h-6 w-6" />
    </a>
  );
}
