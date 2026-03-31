"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight, Check, ChevronRight, Globe2, Star } from "lucide-react";

import { LiveClock } from "@/components/site/live-clock";
import { Container } from "@/components/site/container";
import { useLanguage } from "@/components/site/language-provider";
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

type Locale = "pt" | "en";

const homeCopy = {
  pt: {
    languageLabel: "Idioma",
    languageButton: "EN",
    eyebrow: "Inglês com método, elegância e direção",
    title: "Fluência construída com clareza, constância e acompanhamento de verdade.",
    description:
      "Aulas de inglês para adultos, profissionais e teens que querem evoluir com estratégia, materiais bem selecionados e uma rotina de estudo mais organizada.",
    primaryCta: "Agendar primeira aula",
    whatsappCta: "Falar no WhatsApp",
    highlights: ["teste de nível", "aulas online ao vivo", "área do aluno", "suporte próximo"],
    heroCardEyebrow: "Resultado com direção",
    heroCardTitle: "Mais segurança para falar inglês",
    quote:
      "“A Beatriz conseguiu transformar meu estudo em um processo leve, organizado e muito mais eficaz do que qualquer curso genérico.”",
    statsLabels: [
      "alunos atendidos",
      "retenção média após 6 meses",
      "avaliação média das aulas",
      "de experiência com adultos e teens",
    ],
    differentiators: {
      eyebrow: "Diferenciais",
      title: "Uma proposta pensada para quem quer aprender inglês com direção.",
      description:
        "Cada detalhe das aulas foi construído para dar clareza ao aluno, organizar a rotina e sustentar uma evolução consistente.",
      items: [
        {
          title: "Estratégia personalizada",
          description:
            "Plano de evolução com metas claras, acompanhamento e ajustes de rota em cada etapa.",
        },
        {
          title: "Inglês para vida real",
          description:
            "Aulas com situações práticas, repertório útil e treino de comunicação para contextos reais.",
        },
        {
          title: "Acompanhamento próximo",
          description:
            "Materiais próprios, feedback estruturado, calendário organizado e acompanhamento próximo.",
        },
        {
          title: "Medição de progresso",
          description:
            "Indicadores de desempenho, tarefas guiadas e histórico de evolução visível para o aluno.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Como funciona",
      title: "Um processo claro para o aluno sentir avanço desde o começo.",
      description:
        "Da primeira conversa ao acompanhamento das aulas, cada etapa ajuda a tornar o estudo mais leve, objetivo e possível de manter.",
      items: [
        {
          title: "1. Diagnóstico inicial",
          description:
            "Você faz o teste de nível, responde um breve formulário e agenda a primeira aula.",
        },
        {
          title: "2. Primeira aula",
          description:
            "Mapeamos objetivos, pontos de bloqueio e traçamos um plano compatível com sua rotina.",
        },
        {
          title: "3. Plano de estudo",
          description:
            "Você recebe proposta de trilha, frequência ideal, materiais e metas de curto prazo.",
        },
        {
          title: "4. Acompanhamento",
          description:
            "Cada aula gera feedback, tarefas e progresso registrado na área do aluno.",
        },
      ],
    },
    lessonFormats: {
      eyebrow: "Formatos de aula",
      title: "Pacotes simples, claros e fáceis de comparar.",
      description:
        "Escolha entre 4 aulas no mês, 8 aulas no mês ou aulas extras avulsas conforme disponibilidade.",
      items: [
        {
          title: "Pacote 4 aulas no mês",
          description:
            "1 aula por semana com horário definido. Ideal para manter constância com uma rotina leve e organizada.",
          audience: "Individual ou dupla",
          cadence: "4 aulas mensais",
          cta: "Quero o pacote semanal",
        },
        {
          title: "Pacote 8 aulas no mês",
          description:
            "2 aulas por semana com horário definido. Indicado para quem quer acelerar o desenvolvimento e ganhar mais ritmo.",
          audience: "Individual ou dupla",
          cadence: "8 aulas mensais",
          cta: "Quero o pacote intensivo",
        },
        {
          title: "Aulas extras",
          description:
            "Aulas sem nenhum pacote adquirido. Você escolhe quantas aulas quer no mês e o horário será definido conforme disponibilidade.",
          audience: "Aulas avulsas",
          cadence: "Quantidade flexível",
          cta: "Quero agendar aulas extras",
        },
      ],
    },
    testimonials: {
      eyebrow: "Depoimentos",
      title: "",
      description: "",
      roles: ["Gerente de Projetos", "Aluno do programa intensivo", "Mãe de aluna teen"],
      quotes: [
        "Foi a primeira vez que senti que minha aula tinha direção. Em quatro meses eu já estava conduzindo reuniões em inglês com muito mais confiança.",
        "A Beatriz equilibra acolhimento com exigência. O progresso ficou visível porque tudo é acompanhado de forma muito organizada.",
        "Minha filha finalmente criou consistência. As aulas são leves, mas existe método, acompanhamento e muita clareza.",
      ],
    },
    levelTest: {
      eyebrow: "Teste de nível",
      title: "Comece com um diagnóstico inteligente.",
      description:
        "O teste ajuda a entender seu ponto de partida e torna a primeira aula ainda mais direcionada.",
      bullets: [
        "Avaliação inicial rápida e objetiva",
        "Resultado imediato para orientar o próximo passo",
        "Base para conversar com a Beatriz sobre nível, rotina e objetivos",
      ],
      cta: "Fazer teste agora",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Perguntas frequentes antes do primeiro passo.",
      description:
        "As respostas abaixo ajudam a entender como funcionam as aulas, os materiais e o processo de início.",
      items: [
        "As aulas são online ou presenciais?",
        "A primeira aula é gratuita?",
        "Quanto tempo leva para perceber resultado?",
        "Vocês oferecem preparação para entrevistas e viagens?",
        "Existe material incluso?",
      ],
      answers: [
        "O formato principal é online ao vivo, com recursos digitais, materiais próprios e acompanhamento contínuo.",
        "Sim. A primeira aula funciona como um encontro estratégico para diagnóstico, alinhamento de objetivos e indicação da trilha ideal.",
        "Isso depende da frequência, do objetivo e da dedicação fora da aula, mas muitos alunos percebem mais segurança nas primeiras semanas.",
        "Sim. Há trilhas específicas para trabalho, viagens, entrevistas, apresentações e contextos acadêmicos.",
        "Sim. O aluno recebe materiais selecionados, tarefas, feedbacks e acesso à área com histórico e trilha de estudo.",
      ],
    },
    ctaCards: {
      titles: ["Agende sua primeira aula", "Fale no WhatsApp", "Faça o teste de nível"],
      descriptions: [
        "Descubra seu nível, entenda o melhor formato e receba uma proposta personalizada.",
        "Tire dúvidas rápidas sobre valores, horários, formatos de aula e disponibilidade.",
        "Receba um diagnóstico inicial e comece com mais clareza sobre o próximo passo.",
      ],
      action: "Acessar",
    },
  },
  en: {
    languageLabel: "Language",
    languageButton: "PT",
    eyebrow: "English with method, elegance and direction",
    title: "Fluency built with clarity, consistency and real support.",
    description:
      "English lessons for adults, professionals and teens who want to grow with strategy, carefully selected materials and a more organized study routine.",
    primaryCta: "Book your first lesson",
    whatsappCta: "Chat on WhatsApp",
    highlights: ["placement test", "live online lessons", "student area", "close support"],
    heroCardEyebrow: "Results with direction",
    heroCardTitle: "More confidence to speak English",
    quote:
      "“Beatriz turned my study process into something lighter, more organized and much more effective than any generic course.”",
    statsLabels: [
      "students supported",
      "average retention after 6 months",
      "average lesson rating",
      "of experience with adults and teens",
    ],
    differentiators: {
      eyebrow: "Highlights",
      title: "A thoughtful approach for students who want to learn English with direction.",
      description:
        "Every part of the lessons was designed to bring clarity, organize the routine and support consistent progress.",
      items: [
        {
          title: "Personalized strategy",
          description:
            "A learning plan with clear goals, steady follow-up and adjustments throughout the journey.",
        },
        {
          title: "English for real life",
          description:
            "Lessons built around practical situations, useful vocabulary and communication for real contexts.",
        },
        {
          title: "Close guidance",
          description:
            "Custom materials, structured feedback, organized scheduling and close support throughout the process.",
        },
        {
          title: "Progress tracking",
          description:
            "Performance indicators, guided tasks and visible progress history for the student.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "How it works",
      title: "A clear process so the student feels progress from the start.",
      description:
        "From the first conversation to ongoing support, each step helps make learning lighter, clearer and easier to sustain.",
      items: [
        {
          title: "1. Initial assessment",
          description:
            "You take the placement test, answer a short form and schedule the first lesson.",
        },
        {
          title: "2. First lesson",
          description:
            "We map goals, learning blocks and build a plan that fits your routine.",
        },
        {
          title: "3. Study plan",
          description:
            "You receive a suggested path, ideal frequency, materials and short-term goals.",
        },
        {
          title: "4. Ongoing support",
          description:
            "Each lesson generates feedback, tasks and recorded progress in the student area.",
        },
      ],
    },
    lessonFormats: {
      eyebrow: "Lesson formats",
      title: "Simple, clear packages that are easy to compare.",
      description:
        "Choose between 4 lessons per month, 8 lessons per month or extra lessons according to availability.",
      items: [
        {
          title: "4 lessons per month",
          description:
            "One lesson per week with a fixed schedule. Ideal for keeping consistency with a lighter routine.",
          audience: "Private or pair lessons",
          cadence: "4 monthly lessons",
          cta: "I want the weekly plan",
        },
        {
          title: "8 lessons per month",
          description:
            "Two lessons per week with a fixed schedule. Ideal for students who want faster development and more rhythm.",
          audience: "Private or pair lessons",
          cadence: "8 monthly lessons",
          cta: "I want the intensive plan",
        },
        {
          title: "Extra lessons",
          description:
            "Lessons without a package. You choose how many you want in the month and the schedule depends on availability.",
          audience: "Single extra lessons",
          cadence: "Flexible quantity",
          cta: "I want extra lessons",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "",
      description: "",
      roles: ["Project Manager", "Intensive program student", "Teen student's mother"],
      quotes: [
        "It was the first time I felt my lessons had real direction. In four months I was already leading meetings in English with much more confidence.",
        "Beatriz balances warmth and standards very well. My progress became visible because everything is followed up in such an organized way.",
        "My daughter finally became consistent. The lessons feel light, but there is method, support and a lot of clarity.",
      ],
    },
    levelTest: {
      eyebrow: "Placement test",
      title: "Start with a smart assessment.",
      description:
        "The test helps identify your starting point and makes the first lesson even more focused.",
      bullets: [
        "Quick and objective initial assessment",
        "Immediate result to guide the next step",
        "A good base to talk to Beatriz about level, routine and goals",
      ],
      cta: "Take the test now",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions before the first step.",
      description:
        "The answers below help explain how the lessons, materials and onboarding process work.",
      items: [
        "Are the lessons online or in person?",
        "Is the first lesson free?",
        "How long does it take to notice results?",
        "Do you offer preparation for interviews and travel?",
        "Are materials included?",
      ],
      answers: [
        "The main format is live online lessons, with digital resources, custom materials and continuous support.",
        "Yes. The first lesson works as a strategic meeting for assessment, goal alignment and recommendation of the ideal path.",
        "It depends on frequency, goals and dedication outside class, but many students feel more confident within the first weeks.",
        "Yes. There are specific paths for work, travel, interviews, presentations and academic contexts.",
        "Yes. Students receive selected materials, tasks, feedback and access to an area with history and study path.",
      ],
    },
    ctaCards: {
      titles: ["Book your first lesson", "Chat on WhatsApp", "Take the placement test"],
      descriptions: [
        "Discover your level, understand the best format and receive a personalized proposal.",
        "Ask quick questions about prices, schedules, lesson formats and availability.",
        "Get an initial assessment and start with more clarity about your next step.",
      ],
      action: "Open",
    },
  },
} as const;

export function HomeContent() {
  const { locale, toggleLocale } = useLanguage();

  const copy = useMemo(() => homeCopy[locale], [locale]);

  return (
    <div className="pb-24">
      <section className="relative overflow-hidden">
        <Container className="grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm uppercase tracking-[0.28em] text-[--foreground-soft]">
                {copy.eyebrow}
              </p>
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex items-center gap-2 rounded-full border border-[--border] bg-white/80 px-4 py-2 text-sm font-medium text-[--foreground-muted] transition hover:-translate-y-1 hover:text-[--foreground]"
                aria-label={copy.languageLabel}
              >
                <Globe2 className="h-4 w-4" />
                {copy.languageButton}
              </button>
            </div>
            <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[0.95] text-[--foreground] sm:text-6xl lg:text-7xl">
              {copy.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[--foreground-muted]">
              {copy.description}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/aula-experimental">
                <Button
                  size="lg"
                  className="border border-transparent bg-[linear-gradient(135deg,#8a5b36,#6b4226)] text-white shadow-[0_20px_45px_-24px_rgba(107,66,38,0.9)] hover:-translate-y-1 hover:bg-[linear-gradient(135deg,#9a6a42,#6b4226)]"
                >
                  {copy.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
                <Button
                  variant="secondary"
                  size="lg"
                  className="transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_20px_45px_-24px_rgba(15,23,42,0.22)]"
                >
                  {copy.whatsappCta}
                </Button>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-[--foreground-muted]">
              {copy.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-[--border] bg-white/70 px-4 py-2"
                >
                  <Check className="h-4 w-4 text-[--brand-700]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-8 top-8 h-48 w-48 rounded-full bg-[rgba(182,143,103,0.18)] blur-3xl" />
            <Card className="relative overflow-hidden p-8 sm:p-10">
              <div className="rounded-[2rem] bg-[linear-gradient(180deg,rgba(107,66,38,0.95),rgba(56,37,23,0.95))] p-8 text-white">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.22em] text-white/70">
                      {copy.heroCardEyebrow}
                    </p>
                    <h2 className="mt-3 font-serif text-3xl">{copy.heroCardTitle}</h2>
                  </div>
                  <LiveClock />
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {stats.map((item, index) => (
                    <div key={item.label} className="rounded-[1.5rem] bg-white/8 p-4">
                      <p className="text-3xl font-semibold">{item.value}</p>
                      <p className="mt-2 text-sm text-white/75">{copy.statsLabels[index]}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                  <div className="flex items-center gap-2 text-amber-300">
                    {[...Array(5)].map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/80">{copy.quote}</p>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <div className="grid gap-4 rounded-[2rem] border border-[--border] bg-white/70 p-6 lg:grid-cols-4">
            {stats.map((item, index) => (
              <div
                key={item.label}
                className="border-b border-[--border] pb-4 last:border-b-0 lg:border-b-0 lg:border-r lg:pb-0 lg:last:border-r-0 lg:pr-4"
              >
                <p className="text-3xl font-semibold text-[--foreground]">{item.value}</p>
                <p className="mt-2 text-sm text-[--foreground-muted]">{copy.statsLabels[index]}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow={copy.differentiators.eyebrow}
            title={copy.differentiators.title}
            description={copy.differentiators.description}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {differentiators.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <div className="inline-flex rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[--foreground]">
                    {copy.differentiators.items[index].title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
                    {copy.differentiators.items[index].description}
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
            eyebrow={copy.howItWorks.eyebrow}
            title={copy.howItWorks.title}
            description={copy.howItWorks.description}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-4">
            {howItWorks.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={item.title}>
                  <div className="inline-flex rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[--foreground]">
                    {copy.howItWorks.items[index].title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
                    {copy.howItWorks.items[index].description}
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
            eyebrow={copy.lessonFormats.eyebrow}
            title={copy.lessonFormats.title}
            description={copy.lessonFormats.description}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {lessonFormats.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  className="flex h-full flex-col transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_28px_60px_-30px_rgba(15,23,42,0.18)]"
                  key={item.title}
                >
                  <div className="inline-flex w-fit rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-[--foreground]">
                    {copy.lessonFormats.items[index].title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[--foreground-muted]">
                    {copy.lessonFormats.items[index].description}
                  </p>
                  <div className="mt-6 rounded-[1.5rem] border border-[--border] bg-[--surface] p-4">
                    <p className="text-sm text-[--foreground-muted]">
                      {copy.lessonFormats.items[index].audience}
                    </p>
                    <p className="mt-2 text-sm font-medium text-[--foreground-muted]">
                      {copy.lessonFormats.items[index].cadence}
                    </p>
                    <p className="mt-4 text-lg font-semibold text-[--foreground]">
                      {item.individualPrice}
                    </p>
                    {item.duoPrice ? (
                      <p className="mt-2 text-sm text-[--foreground-muted]">{item.duoPrice}</p>
                    ) : null}
                  </div>
                  <Link
                    href="/contato"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[--brand-700]"
                  >
                    {copy.lessonFormats.items[index].cta}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid items-start gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <SectionHeading
              eyebrow={copy.testimonials.eyebrow}
              title={copy.testimonials.title}
              description={copy.testimonials.description}
            />
            <div className="mt-8 space-y-4">
              {testimonials.map((item, index) => (
                <Card key={item.name}>
                  <p className="text-sm leading-7 text-[--foreground-muted]">
                    “{copy.testimonials.quotes[index]}”
                  </p>
                  <div className="mt-4">
                    <p className="font-semibold text-[--foreground]">{item.name}</p>
                    <p className="text-sm text-[--foreground-soft]">
                      {copy.testimonials.roles[index]}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          <Card className="mt-[2.75rem] self-start">
            <SectionHeading
              eyebrow={copy.levelTest.eyebrow}
              title={copy.levelTest.title}
              description={copy.levelTest.description}
            />
            <div className="mt-8 space-y-4">
              {copy.levelTest.bullets.map((item) => (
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
              <Button>{copy.levelTest.cta}</Button>
            </Link>
          </Card>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow={copy.faq.eyebrow}
            title={copy.faq.title}
            description={copy.faq.description}
          />
          <div className="mt-10 grid gap-4">
            {faqs.map((item, index) => (
              <Card key={item.question}>
                <h3 className="text-lg font-semibold text-[--foreground]">
                  {copy.faq.items[index]}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[--foreground-muted]">
                  {copy.faq.answers[index]}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-6 lg:grid-cols-3">
          {ctaCards.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <Card className="flex h-full flex-col border-[rgba(107,66,38,0.2)] bg-[linear-gradient(135deg,rgba(107,66,38,0.98),rgba(82,54,35,0.95))] text-white shadow-[0_24px_60px_-30px_rgba(107,66,38,0.7)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_30px_70px_-30px_rgba(107,66,38,0.85)]">
                <div className="inline-flex w-fit rounded-full bg-white/10 p-3 text-white/85">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {copy.ctaCards.titles[index]}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-white/80">
                  {copy.ctaCards.descriptions[index]}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
                  {copy.ctaCards.action}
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
    </div>
  );
}
