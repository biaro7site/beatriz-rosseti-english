import type { LucideIcon } from "lucide-react";
import {
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarCheck2,
  ChartNoAxesCombined,
  CheckCircle2,
  Clock3,
  FileText,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  MessageCircleMore,
  NotebookPen,
  PlayCircle,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

export const siteConfig = {
  name: "Beatriz Rosseti",
  role: "Professora de Inglês",
  description:
    "Site premium para aulas de inglês com foco em fluência, confiança e resultados consistentes.",
  url: "https://beatrizrosseti.com",
  whatsapp: "5511999999999",
  email: "contato@beatrizrosseti.com",
  instagram: "@beatrizrosseti.english",
  calendly: "https://calendly.com/beatrizrosseti/aula-experimental",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Metodologia", href: "/metodologia" },
  { label: "Aulas", href: "/aulas" },
  { label: "Aula experimental", href: "/aula-experimental" },
  { label: "Teste de nível", href: "/teste-de-nivel" },
  { label: "Depoimentos", href: "/depoimentos" },
  { label: "Blog", href: "/blog" },
  { label: "Materiais gratuitos", href: "/materiais-gratuitos" },
  { label: "FAQ", href: "/faq" },
  { label: "Contato", href: "/contato" },
  { label: "Login", href: "/login" },
  { label: "Área do aluno", href: "/area-do-aluno" },
];

export const stats = [
  { value: "350+", label: "alunos atendidos" },
  { value: "92%", label: "retenção média após 6 meses" },
  { value: "4,9/5", label: "avaliação média das aulas" },
  { value: "10 anos", label: "de experiência com adultos e teens" },
];

type ItemWithIcon = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const differentiators: ItemWithIcon[] = [
  {
    title: "Estratégia personalizada",
    description:
      "Plano de evolução com metas claras, acompanhamento e ajustes de rota em cada etapa.",
    icon: Target,
  },
  {
    title: "Inglês para vida real",
    description:
      "Aulas com situações práticas, repertório útil e treino de comunicação para contextos reais.",
    icon: Globe2,
  },
  {
    title: "Experiência premium",
    description:
      "Materiais próprios, feedback estruturado, calendário organizado e suporte próximo.",
    icon: Sparkles,
  },
  {
    title: "Medição de progresso",
    description:
      "Indicadores de desempenho, tarefas guiadas e histórico de evolução visível para o aluno.",
    icon: ChartNoAxesCombined,
  },
];

export const howItWorks: ItemWithIcon[] = [
  {
    title: "1. Diagnóstico inicial",
    description:
      "Você faz o teste de nível, responde um breve formulário e agenda a aula experimental.",
    icon: FileText,
  },
  {
    title: "2. Aula experimental",
    description:
      "Mapeamos objetivos, pontos de bloqueio e traçamos um plano compatível com sua rotina.",
    icon: PlayCircle,
  },
  {
    title: "3. Plano de estudo",
    description:
      "Você recebe proposta de trilha, frequência ideal, materiais e metas de curto prazo.",
    icon: NotebookPen,
  },
  {
    title: "4. Acompanhamento",
    description:
      "Cada aula gera feedback, tarefas e progresso registrado na área do aluno.",
    icon: LayoutDashboard,
  },
];

export const lessonFormats: Array<
  ItemWithIcon & { price: string; audience: string; cta: string }
> = [
  {
    title: "Mentoria individual",
    description:
      "Para quem quer avanço acelerado, correção detalhada e um plano 100% adaptado.",
    icon: GraduationCap,
    price: "a partir de R$ 320/mês",
    audience: "Adultos e profissionais",
    cta: "Quero aulas individuais",
  },
  {
    title: "Inglês para carreira",
    description:
      "Foco em reuniões, entrevistas, apresentações, networking e comunicação internacional.",
    icon: BriefcaseBusiness,
    price: "a partir de R$ 420/mês",
    audience: "Profissionais e lideranças",
    cta: "Quero inglês para trabalho",
  },
  {
    title: "Programa teens",
    description:
      "Aulas envolventes com rotina, repertório funcional e incentivo constante à autonomia.",
    icon: BookOpenCheck,
    price: "a partir de R$ 280/mês",
    audience: "Adolescentes",
    cta: "Quero saber sobre teens",
  },
];

export const testimonials = [
  {
    name: "Larissa A.",
    role: "Gerente de Projetos",
    quote:
      "Foi a primeira vez que senti que minha aula tinha direção. Em quatro meses eu já estava conduzindo reuniões em inglês com muito mais confiança.",
  },
  {
    name: "Mateus R.",
    role: "Aluno do programa intensivo",
    quote:
      "A Beatriz equilibra acolhimento com exigência. O progresso ficou visível porque tudo é acompanhado de forma muito organizada.",
  },
  {
    name: "Fernanda S.",
    role: "Mãe de aluna teen",
    quote:
      "Minha filha finalmente criou consistência. As aulas são leves, mas existe método, acompanhamento e muita clareza.",
  },
];

export const faqs = [
  {
    question: "As aulas são online ou presenciais?",
    answer:
      "O formato principal é online ao vivo, com recursos digitais, materiais próprios e acompanhamento contínuo.",
  },
  {
    question: "A aula experimental é gratuita?",
    answer:
      "Sim. A aula experimental funciona como um encontro estratégico para diagnóstico, alinhamento de objetivos e indicação da trilha ideal.",
  },
  {
    question: "Quanto tempo leva para perceber resultado?",
    answer:
      "Isso depende da frequência, do objetivo e da dedicação fora da aula, mas muitos alunos percebem mais segurança nas primeiras semanas.",
  },
  {
    question: "Vocês oferecem preparação para entrevistas e viagens?",
    answer:
      "Sim. Há trilhas específicas para trabalho, viagens, entrevistas, apresentações e contextos acadêmicos.",
  },
  {
    question: "Existe material incluso?",
    answer:
      "Sim. O aluno recebe materiais selecionados, tarefas, feedbacks e acesso à área com histórico e trilha de estudo.",
  },
];

export const blogPosts = [
  {
    slug: "como-perder-o-medo-de-falar-ingles",
    title: "Como perder o medo de falar inglês sem esperar a perfeição",
    excerpt:
      "Um plano prático para sair do travamento, ganhar repertório e construir confiança de forma consistente.",
    category: "Fluência",
    readTime: "6 min",
    date: "18 mar 2026",
    content: [
      "O medo de falar inglês quase nunca nasce da falta total de conhecimento. Na maioria das vezes, ele surge da pressão de querer dizer tudo perfeitamente.",
      "A saída mais eficiente não é esperar ficar pronto, mas criar um ambiente em que o erro faz parte do processo. A aula certa reduz atrito, organiza metas e dá repertório aplicável.",
      "Quando o aluno passa a repetir estruturas úteis em contextos reais, a fala deixa de ser uma prova e vira comunicação.",
    ],
  },
  {
    slug: "ingles-para-profissionais-ocupados",
    title: "Inglês para profissionais ocupados: como estudar mesmo com agenda cheia",
    excerpt:
      "Uma rotina enxuta e inteligente para manter constância sem depender de horas livres perfeitas.",
    category: "Rotina",
    readTime: "5 min",
    date: "07 mar 2026",
    content: [
      "Quem trabalha muito não precisa de um plano maior. Precisa de um plano melhor.",
      "Microtarefas, revisão intencional e aulas com objetivos claros produzem mais resultado do que acúmulo de conteúdo.",
      "A consistência aumenta quando o estudo respeita a realidade da agenda e se conecta a metas concretas.",
    ],
  },
  {
    slug: "o-que-avalia-um-teste-de-nivel",
    title: "O que um bom teste de nível realmente deve avaliar",
    excerpt:
      "Mais do que gramática solta, o diagnóstico certo precisa mapear objetivo, repertório e segurança comunicativa.",
    category: "Diagnóstico",
    readTime: "4 min",
    date: "28 fev 2026",
    content: [
      "Um teste de nível eficiente não mede apenas acertos. Ele ajuda a tomar decisões melhores sobre ritmo, conteúdo e formato de aula.",
      "Por isso, além das respostas, é importante entender contexto profissional, histórico e meta de uso da língua.",
    ],
  },
];

export const freeMaterials = [
  {
    title: "Guia de estudo semanal para adultos ocupados",
    description:
      "Checklist com rotina de 20 minutos por dia para manter consistência e reduzir a sensação de atraso.",
    format: "PDF",
  },
  {
    title: "Workbook de conversação para aula experimental",
    description:
      "Material com perguntas, estruturas úteis e vocabulário para entrar na aula mais confiante.",
    format: "PDF",
  },
  {
    title: "Mini planner de vocabulário para viagens",
    description:
      "Expressões essenciais, situações frequentes e espaço para montar seu repertório pessoal.",
    format: "Notion + PDF",
  },
];

export const studentHighlights = [
  { label: "Progresso geral", value: "74%", icon: ChartNoAxesCombined },
  { label: "Próxima aula", value: "Quinta, 19h", icon: CalendarCheck2 },
  { label: "Tarefas pendentes", value: "2", icon: CheckCircle2 },
  { label: "Horas estudadas", value: "31h", icon: Clock3 },
];

export const studentTasks = [
  "Assistir ao feedback da aula 12 e anotar 3 pontos de melhoria na pronúncia.",
  "Completar o workbook de apresentações profissionais antes da próxima aula.",
  "Gravar um áudio de 90 segundos respondendo à pergunta guia da semana.",
];

export const adminMetrics = [
  { label: "Leads no mês", value: "48" },
  { label: "Aulas experimentais agendadas", value: "19" },
  { label: "Taxa de conversão", value: "39%" },
  { label: "Alunos ativos", value: "62" },
];

export const levelQuestions = [
  {
    id: 1,
    prompt: "Qual frase soa mais natural para falar sobre rotina?",
    options: [
      { text: "I go to the gym three times a week.", level: "A2" },
      { text: "I am go gym three times in week.", level: "A1" },
      { text: "I have been going to the gym regularly lately.", level: "B1" },
    ],
  },
  {
    id: 2,
    prompt: "Como você diria que terminou uma tarefa antes do prazo?",
    options: [
      { text: "I finished it ahead of schedule.", level: "B1" },
      { text: "I finish before the time.", level: "A2" },
      { text: "I had finished before the deadline, which was a relief.", level: "B2" },
    ],
  },
  {
    id: 3,
    prompt: "Qual resposta demonstra maior precisão para opinião?",
    options: [
      { text: "I think it's good.", level: "A2" },
      {
        text: "From my perspective, it is effective but could be simpler.",
        level: "B2",
      },
      { text: "It good because yes.", level: "A1" },
    ],
  },
];

export const ctaCards = [
  {
    title: "Agende uma aula experimental",
    description:
      "Descubra seu nível, entenda o melhor formato e receba uma proposta personalizada.",
    href: "/aula-experimental",
    icon: CalendarCheck2,
  },
  {
    title: "Fale no WhatsApp",
    description:
      "Tire dúvidas rápidas sobre valores, horários, formatos de aula e disponibilidade.",
    href: `https://wa.me/${siteConfig.whatsapp}`,
    icon: MessageCircleMore,
  },
  {
    title: "Faça o teste de nível",
    description:
      "Receba um diagnóstico inicial e comece com mais clareza sobre o próximo passo.",
    href: "/teste-de-nivel",
    icon: Users,
  },
];
