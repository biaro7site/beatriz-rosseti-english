import { adminMetrics } from "@/content/site";
import { Card } from "@/components/ui/card";

export function AdminDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminMetrics.map((metric) => (
          <Card key={metric.label}>
            <p className="text-sm text-[--foreground-muted]">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold text-[--foreground]">{metric.value}</p>
          </Card>
        ))}
      </div>
      <Card>
        <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
          Rotina administrativa
        </p>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {[
            "Novos contatos aguardando primeiro retorno",
            "Aulas experimentais agendadas para esta semana",
            "Alunos em início de trilha e organização de rotina",
          ].map((text) => (
            <div
              key={text}
              className="rounded-[1.5rem] border border-[--border] bg-[--surface] p-5 text-sm leading-6 text-[--foreground-muted]"
            >
              {text}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
