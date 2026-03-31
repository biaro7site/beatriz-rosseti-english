import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { blogPosts } from "@/content/site";
import { Container } from "@/components/site/container";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <Container className="py-16 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <p className="text-sm uppercase tracking-[0.22em] text-[--foreground-soft]">
          {post.category}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-[--foreground] sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-[--foreground-muted]">
          {post.date} • {post.readTime}
        </p>
        <div className="mt-10 space-y-6 text-base leading-8 text-[--foreground-muted]">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Container>
  );
}
