import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Star } from "lucide-react";

import { LeadForm } from "@/components/forms/lead-form";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ctaCards,
  differentiators,
  faqs,
  howItWorks,
  lessonFormats,
  stats,
  testimonials,
} from "@/content/site";

export default function HomePage() {
  return (
    <div className="pb-24">
      <section className="relative overflow-hidden">
        <Container className="grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-[--foreground-soft]">
              Inglês com método, elegância e direção
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[0.95] text-[--foreground] sm:text-6xl lg:text-7xl">
              Fluência construída com clareza, constância e uma experiência premium.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[--foreground-muted]">
              Aulas de inglês para adultos, profissionais e teens que querem evoluir
              com estratégia, materiais de alto nível e acompanhamento real do progresso.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/aula-experimental">
                <Button size="lg">
                  Agendar aula experimental
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
                <Button variant="secondary" size="lg">
                  Falar no WhatsApp
                </Button>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-[--foreground-muted]">
              {["teste de nível", "aulas online ao vivo", "área do aluno", "suporte próximo"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-[--border] bg-white/70 px-4 py-2"
                  >
                    <Check className="h-4 w-4 text-[--brand-700]" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-8 top-8 h-48 w-48 rounded-full bg-[rgba(182,143,103,0.18)] blur-3xl" />
            <Card className="relative overflow-hidden p-8 sm:p-10">
              <div className="rounded-[2rem] bg-[linear-gradient(180deg,rgba(107,66,38,0.95),rgba(56,37,23,0.95))] p-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.22em] text-white/70">
                      Resultado com direção
                    </p>
                    <h2 className="mt-3 font-serif text-3xl">Mais segurança para falar inglês</h2>
                  </div>
                  <div className="rounded-full bg-white/10 px-4 py-2 text-sm">Premium</div>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {stats.map((item) => (
                    <div key={item.label} className="rounded-[1.5rem] bg-white/8 p-4">
                      <p className="text-3xl font-semibold">{item.value}</p>
                      <p className="mt-2 text-sm text-white/75">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                  <div className="flex items-center gap-2 text-amber-300">
                    {[...Array(5)].map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/80">
                    “A Beatriz conseguiu transformar meu estudo em um processo leve,
                    organizado e muito mais eficaz do que qualquer curso genérico.”
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <div className="grid gap-4 rounded-[2rem] border border-[--border] bg-white/70 p-6 lg:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="border-b border-[--border] pb-4 last:border-b-0 lg:border-b-0 lg:border-r lg:pb-0 lg:last:border-r-0 lg:pr-4"
              >
                <p className="text-3xl font-semibold text-[--foreground]">{item.value}</p>
                <p className="mt-2 text-sm text-[--foreground-muted]">{item.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Diferenciais"
            title="Uma experiência mais sofisticada do que o inglês tradicional."
            description="O site e a proposta foram desenhados para posicionar autoridade, aumentar conversão e entregar uma jornada que continua depois da aula."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {differentiators.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <div className="inline-flex rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[--foreground]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Como funciona"
            title="Um processo claro para o aluno sentir avanço desde o começo."
            description="Cada etapa foi pensada para reduzir dúvida, aumentar confiança e sustentar a permanência do aluno."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-4">
            {howItWorks.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <div className="inline-flex rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[--foreground]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
                    {item.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Formatos de aula"
            title="Escolha a trilha que conversa com seu momento e sua meta."
            description="Aulas individuais, foco em carreira e programa teens com posicionamento mais premium e escalável."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {lessonFormats.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="flex h-full flex-col">
                  <div className="inline-flex w-fit rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-[--foreground]">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[--foreground-muted]">
                    {item.description}
                  </p>
                  <div className="mt-6 rounded-[1.5rem] border border-[--border] bg-[--surface] p-4">
                    <p className="text-sm text-[--foreground-muted]">{item.audience}</p>
                    <p className="mt-2 text-lg font-semibold text-[--foreground]">{item.price}</p>
                  </div>
                  <Link
                    href="/contato"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[--brand-700]"
                  >
                    {item.cta}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <SectionHeading
              eyebrow="Depoimentos"
              title="Prova social que sustenta confiança e decisão."
              description="Uma home premium precisa mostrar resultado real e sensação de acompanhamento próximo."
            />
            <div className="mt-8 space-y-4">
              {testimonials.map((item) => (
                <Card key={item.name}>
                  <p className="text-sm leading-7 text-[--foreground-muted]">“{item.quote}”</p>
                  <div className="mt-4">
                    <p className="font-semibold text-[--foreground]">{item.name}</p>
                    <p className="text-sm text-[--foreground-soft]">{item.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          <Card className="self-start">
            <SectionHeading
              eyebrow="Teste de nível"
              title="Comece com um diagnóstico inteligente."
              description="Capture leads qualificados e leve o visitante para a próxima etapa com mais intenção."
            />
            <div className="mt-8 space-y-4">
              {[
                "Avaliação inicial rápida e elegante",
                "Resultado imediato com CTA para agendamento",
                "Integração pronta para armazenar respostas no Supabase",
              ].map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-[1.5rem] border border-[--border] bg-[--surface] p-4"
                >
                  <Check className="mt-1 h-4 w-4 text-[--brand-700]" />
                  <p className="text-sm leading-7 text-[--foreground-muted]">{item}</p>
                </div>
              ))}
            </div>
            <Link href="/teste-de-nivel" className="mt-8 inline-flex">
              <Button>Fazer teste agora</Button>
            </Link>
          </Card>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Perguntas que reduzem objeção antes do primeiro contato."
            description="As respostas abaixo ajudam a encurtar o caminho entre interesse e agendamento."
          />
          <div className="mt-10 grid gap-4">
            {faqs.map((item) => (
              <Card key={item.question}>
                <h3 className="text-lg font-semibold text-[--foreground]">{item.question}</h3>
                <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">{item.answer}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-6 lg:grid-cols-3">
          {ctaCards.map((item) => {
            const Icon = item.icon;
            const content = (
              <Card className="flex h-full flex-col">
                <div className="inline-flex w-fit rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-[--foreground]">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[--foreground-muted]">
                  {item.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[--brand-700]">
                  Acessar
                  <ChevronRight className="h-4 w-4" />
                </span>
              </Card>
            );

            return item.href.startsWith("http") ? (
              <a key={item.title} href={item.href} target="_blank" rel="noreferrer">
                {content}
              </a>
            ) : (
              <Link key={item.title} href={item.href}>
                {content}
              </Link>
            );
          })}
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Card className="grid gap-8 overflow-hidden bg-[linear-gradient(135deg,rgba(107,66,38,0.98),rgba(82,54,35,0.95))] p-8 text-white lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-white/65">CTA final</p>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                Um site feito para converter agora e escalar depois.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">
                Capte leads, gere autoridade com conteúdo, conduza o visitante para o
                WhatsApp ou para a aula experimental e prepare o terreno para uma futura
                área do aluno robusta com Supabase.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link href="/aula-experimental">
                  <Button variant="secondary" size="lg">
                    Quero agendar minha aula
                  </Button>
                </Link>
                <Link href="/contato">
                  <Button
                    variant="ghost"
                    size="lg"
                    className="border border-white/20 text-white hover:bg-white/10"
                  >
                    Falar com a Beatriz
                  </Button>
                </Link>
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-6">
              <p className="text-sm leading-7 text-white/80">
                Receba um material gratuito e entre no funil de relacionamento com uma
                experiência mais refinada do que um simples formulário.
              </p>
              <div className="mt-5 rounded-[1.5rem] bg-white p-4 text-[--foreground]">
                <LeadForm />
              </div>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
