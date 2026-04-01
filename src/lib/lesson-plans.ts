export type LessonPlanId = "package-4" | "package-8" | "extra-lessons";
export type LessonModeId = "individual" | "dupla" | "avulsa";

export type LessonPlanDefinition = {
  id: LessonPlanId;
  title: {
    pt: string;
    en: string;
  };
  modeLabel: {
    pt: string;
    en: string;
  };
  amountDue: {
    individual?: string;
    dupla?: string;
    avulsa?: string;
  };
};

export const lessonPlanDefinitions: LessonPlanDefinition[] = [
  {
    id: "package-4",
    title: {
      pt: "Pacote 4 aulas no mês",
      en: "4 lessons per month",
    },
    modeLabel: {
      pt: "Formato da aula",
      en: "Lesson format",
    },
    amountDue: {
      individual: "R$ 280",
      dupla: "R$ 200 por pessoa",
    },
  },
  {
    id: "package-8",
    title: {
      pt: "Pacote 8 aulas no mês",
      en: "8 lessons per month",
    },
    modeLabel: {
      pt: "Formato da aula",
      en: "Lesson format",
    },
    amountDue: {
      individual: "R$ 480",
      dupla: "R$ 380 por pessoa",
    },
  },
  {
    id: "extra-lessons",
    title: {
      pt: "Aulas extras",
      en: "Extra lessons",
    },
    modeLabel: {
      pt: "Tipo de reserva",
      en: "Booking type",
    },
    amountDue: {
      avulsa: "R$ 120 por aula",
    },
  },
];

export function getLessonPlan(planId?: string | null) {
  return lessonPlanDefinitions.find((plan) => plan.id === planId) ?? null;
}

export function getLessonModeOptions(planId?: string | null) {
  const plan = getLessonPlan(planId);

  if (!plan) return [];

  if (plan.id === "extra-lessons") {
    return [
      {
        id: "avulsa" as const,
        label: {
          pt: "Aula avulsa",
          en: "Single lesson",
        },
        amountDue: plan.amountDue.avulsa!,
      },
    ];
  }

  return [
    {
      id: "individual" as const,
      label: {
        pt: "Individual",
        en: "Private",
      },
      amountDue: plan.amountDue.individual!,
    },
    {
      id: "dupla" as const,
      label: {
        pt: "Dupla",
        en: "Pair",
      },
      amountDue: plan.amountDue.dupla!,
    },
  ];
}
