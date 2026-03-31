"use client";

import { studentHighlights, studentTasks } from "@/content/site";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/site/language-provider";

export function StudentDashboard() {
  const { locale } = useLanguage();

  const highlightLabels =
    locale === "pt"
      ? studentHighlights.map((item) => item.label)
      : ["Overall progress", "Next lesson", "Pending tasks", "Study hours"];

  const tasks =
    locale === "pt"
      ? studentTasks
      : [
          "Watch the feedback from lesson 12 and note 3 pronunciation improvement points.",
          "Complete the presentations workbook before the next lesson.",
          "Record a 90-second audio answering this week's guiding question.",
        ];

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {studentHighlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[--foreground-muted]">{highlightLabels[index]}</p>
                  <p className="mt-3 text-3xl font-semibold text-[--foreground]">{item.value}</p>
                </div>
                <div className="rounded-full bg-[--brand-50] p-3 text-[--brand-700]">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            {locale === "pt" ? "Trilhas e materiais" : "Tracks and materials"}
          </p>
          <h3 className="mt-3 font-serif text-2xl text-[--foreground]">
            {locale === "pt"
              ? "Módulo atual: comunicação em reuniões"
              : "Current module: communication in meetings"}
          </h3>
          <div className="mt-6 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm text-[--foreground-muted]">
                <span>{locale === "pt" ? "Progresso do módulo" : "Module progress"}</span>
                <span>74%</span>
              </div>
              <div className="h-3 rounded-full bg-[--border]">
                <div className="h-3 w-[74%] rounded-full bg-[--brand-700]" />
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-5">
              <p className="font-medium text-[--foreground]">
                {locale === "pt" ? "Materiais liberados" : "Available materials"}
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[--foreground-muted]">
                <li>
                  {locale === "pt"
                    ? "Workbook: reuniões e alinhamentos"
                    : "Workbook: meetings and alignment"}
                </li>
                <li>
                  {locale === "pt"
                    ? "Glossário comentado com vocabulário estratégico"
                    : "Commented glossary with strategic vocabulary"}
                </li>
                <li>
                  {locale === "pt"
                    ? "Feedback em vídeo da última aula"
                    : "Video feedback from the latest lesson"}
                </li>
              </ul>
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            {locale === "pt" ? "Tarefas da semana" : "Tasks of the week"}
          </p>
          <ul className="mt-4 space-y-3">
            {tasks.map((task) => (
              <li
                key={task}
                className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-4 text-sm leading-6 text-[--foreground-muted]"
              >
                {task}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
