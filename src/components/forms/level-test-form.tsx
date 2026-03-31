"use client";

import { useMemo, useState } from "react";

import { levelQuestions } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const scoreMap = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
} as const;

function getLevel(score: number) {
  if (score <= 4) return "A1-A2";
  if (score <= 8) return "A2-B1";
  return "B1-B2";
}

export function LevelTestForm() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => {
    const score = Object.values(answers).reduce((sum, current) => sum + current, 0);
    return getLevel(score);
  }, [answers]);

  async function handleFinish() {
    setSubmitted(true);
    await fetch("/api/level-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers, result }),
    });
  }

  return (
    <div className="space-y-6">
      {levelQuestions.map((question) => (
        <Card key={question.id}>
          <p className="text-lg font-semibold text-[--foreground]">{question.prompt}</p>
          <div className="mt-4 grid gap-3">
            {question.options.map((option) => (
              <label
                key={option.text}
                className="flex cursor-pointer items-start gap-3 rounded-[1.5rem] border border-[--border] bg-[--surface] p-4 transition hover:border-[--brand-400]"
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  className="mt-1"
                  onChange={() =>
                    setAnswers((current) => ({
                      ...current,
                      [question.id]:
                        scoreMap[option.level as keyof typeof scoreMap],
                    }))
                  }
                />
                <span className="text-sm leading-6 text-[--foreground-muted]">
                  {option.text}
                </span>
              </label>
            ))}
          </div>
        </Card>
      ))}
      <Button onClick={handleFinish}>Ver meu resultado</Button>
      {submitted ? (
        <Card className="bg-[--brand-50]">
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            Resultado inicial
          </p>
          <h3 className="mt-3 font-serif text-3xl text-[--foreground]">{result}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[--foreground-muted]">
            Este diagnóstico é uma referência inicial. Na aula experimental, a Beatriz
            valida sua comunicação oral, objetivos e melhor trilha de evolução.
          </p>
        </Card>
      ) : null}
    </div>
  );
}
