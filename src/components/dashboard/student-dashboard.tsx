import { studentHighlights, studentTasks } from "@/content/site";
import { Card } from "@/components/ui/card";

export function StudentDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {studentHighlights.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[--foreground-muted]">{item.label}</p>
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
            Trilhas e materiais
          </p>
          <h3 className="mt-3 font-serif text-2xl text-[--foreground]">
            Módulo atual: comunicação em reuniões
          </h3>
          <div className="mt-6 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm text-[--foreground-muted]">
                <span>Progresso do módulo</span>
                <span>74%</span>
              </div>
              <div className="h-3 rounded-full bg-[--border]">
                <div className="h-3 w-[74%] rounded-full bg-[--brand-700]" />
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-5">
              <p className="font-medium text-[--foreground]">Materiais liberados</p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[--foreground-muted]">
                <li>Workbook: reuniões e alinhamentos</li>
                <li>Glossário comentado com vocabulário estratégico</li>
                <li>Feedback em vídeo da última aula</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            Tarefas da semana
          </p>
          <ul className="mt-4 space-y-3">
            {studentTasks.map((task) => (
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
