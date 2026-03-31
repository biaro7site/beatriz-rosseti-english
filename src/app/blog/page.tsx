import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { blogPosts } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Conteúdo para autoridade, SEO e educação do lead antes da matrícula.",
};

export default function BlogPage() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Blog"
        title="Conteúdo para atrair, educar e aumentar a confiança no seu método."
        description="O blog funciona como uma peça estratégica de SEO e autoridade para captação orgânica."
      />
      <div className="mt-10 grid gap-6">
        {blogPosts.map((post) => (
          <Card key={post.slug} className="grid gap-6 md:grid-cols-[0.18fr_0.82fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
                {post.category}
              </p>
              <p className="mt-2 text-sm text-[--foreground-muted]">{post.date}</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-[--foreground]">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[--brand-700]"
              >
                Ler artigo
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
