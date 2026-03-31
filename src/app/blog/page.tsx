"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";
import { blogPosts } from "@/content/site";

export default function BlogPage() {
  const { locale } = useLanguage();

  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Blog"
        title={
          locale === "pt"
            ? "Conteúdos para estudar melhor, ganhar clareza e evoluir com mais confiança."
            : "Content to study better, gain clarity and grow with more confidence."
        }
        description={
          locale === "pt"
            ? "Aqui a Beatriz compartilha orientações práticas sobre fluência, rotina de estudos e uso real do inglês."
            : "Here Beatriz shares practical guidance on fluency, study routine and real-life use of English."
        }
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
                {locale === "pt" ? "Ler artigo" : "Read article"}
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
