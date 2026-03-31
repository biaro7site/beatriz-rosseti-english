"use client";

import { useMemo, useState } from "react";

import { levelTestGroups } from "@/content/site";
import { useLanguage } from "@/components/site/language-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const scoreMap = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
} as const;

function getResultForScore(groupId: string, score: number) {
  const group = levelTestGroups.find((item) => item.id === groupId);

  if (!group) {
    return null;
  }

  return (
    group.resultBands.find((band) => score <= band.maxScore) ??
    group.resultBands[group.resultBands.length - 1]
  );
}

export function LevelTestForm() {
  const { locale } = useLanguage();
  const [selectedGroupId, setSelectedGroupId] = useState<(typeof levelTestGroups)[number]["id"] | null>(
    null,
  );
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const activeGroup = useMemo(
    () => levelTestGroups.find((group) => group.id === selectedGroupId) ?? null,
    [selectedGroupId],
  );

  const result = useMemo(() => {
    if (!activeGroup) return null;

    const score = Object.values(answers).reduce((sum, current) => sum + current, 0);
    return getResultForScore(activeGroup.id, score);
  }, [activeGroup, answers]);

  function handleSelectGroup(groupId: (typeof levelTestGroups)[number]["id"]) {
    setSelectedGroupId(groupId);
    setAnswers({});
    setSubmitted(false);
    setErrorMessage("");
  }

  async function handleFinish() {
    if (!activeGroup) {
      setErrorMessage(
        locale === "pt"
          ? "Escolha a faixa etária antes de continuar."
          : "Choose the age range before continuing.",
      );
      return;
    }

    if (Object.keys(answers).length !== activeGroup.questions.length) {
      setErrorMessage(
        locale === "pt"
          ? "Responda todas as perguntas antes de ver o resultado."
          : "Answer all questions before viewing the result.",
      );
      return;
    }

    if (!result) {
      setErrorMessage(
        locale === "pt"
          ? "Não foi possível calcular o resultado."
          : "It was not possible to calculate the result.",
      );
      return;
    }

    setErrorMessage("");
    setSubmitted(true);

    await fetch("/api/level-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ageGroup: activeGroup.label,
        answers,
        result: result.label,
      }),
    });
  }

  return (
    <div className="space-y-6">
      <Card>
        <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
          {locale === "pt" ? "Faixa etária" : "Age range"}
        </p>
        <h3 className="mt-3 font-serif text-3xl text-[--foreground]">
          {locale === "pt"
            ? "Escolha a idade para ver o teste certo."
            : "Choose the age to see the right test."}
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[--foreground-muted]">
          {locale === "pt"
            ? "Cada faixa usa perguntas adequadas ao momento do aluno para tornar o resultado mais útil e mais próximo da realidade."
            : "Each range uses age-appropriate questions to make the result more useful and closer to reality."}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {levelTestGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => handleSelectGroup(group.id)}
              className={`rounded-[1.75rem] border p-5 text-left transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(15,23,42,0.2)] ${
                selectedGroupId === group.id
                  ? "border-[--brand-700] bg-[--brand-50]"
                  : "border-[--border] bg-white"
              }`}
            >
              <p className="text-lg font-semibold text-[--foreground]">
                {locale === "pt"
                  ? group.label
                  : group.id === "8-12"
                    ? "08 to 12 years old"
                    : "Older than 12"}
              </p>
              <p className="mt-2 text-sm leading-7 text-[--foreground-muted]">
                {locale === "pt"
                  ? group.description
                  : group.id === "8-12"
                    ? "Lighter questions focused on vocabulary, comprehension and everyday sentence building."
                    : "More complete questions focused on reading, structure choice and communication clarity."}
              </p>
            </button>
          ))}
        </div>
      </Card>

      {activeGroup ? (
        <>
          <div className="flex items-center justify-between">
            <p className="text-sm text-[--foreground-muted]">
              {locale === "pt"
                ? `${activeGroup.questions.length} perguntas para ${activeGroup.label}`
                : `${activeGroup.questions.length} questions for ${
                    activeGroup.id === "8-12" ? "08 to 12 years old" : "older than 12"
                  }`}
            </p>
            <p className="text-sm font-medium text-[--brand-700]">
              {Object.keys(answers).length}/{activeGroup.questions.length}{" "}
              {locale === "pt" ? "respondidas" : "answered"}
            </p>
          </div>

          {activeGroup.questions.map((question) => (
            <Card key={`${activeGroup.id}-${question.id}`}>
              <p className="text-lg font-semibold text-[--foreground]">{question.prompt}</p>
              <div className="mt-4 grid gap-3">
                {question.options.map((option) => (
                  <label
                    key={option.text}
                    className={`flex cursor-pointer items-start gap-3 rounded-[1.5rem] border p-4 transition hover:border-[--brand-400] ${
                      answers[question.id] === scoreMap[option.level as keyof typeof scoreMap]
                        ? "border-[--brand-700] bg-[--brand-50]"
                        : "border-[--border] bg-[--surface]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${activeGroup.id}-${question.id}`}
                      className="mt-1"
                      checked={
                        answers[question.id] ===
                        scoreMap[option.level as keyof typeof scoreMap]
                      }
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
        </>
      ) : null}

      {errorMessage ? (
        <Card className="border-amber-200 bg-amber-50 text-amber-950">
          <p className="text-sm leading-7">{errorMessage}</p>
        </Card>
      ) : null}

      <Button onClick={handleFinish}>
        {locale === "pt" ? "Ver meu resultado" : "See my result"}
      </Button>

      {submitted && result && activeGroup ? (
        <Card className="bg-[--brand-50]">
          <p className="text-xs uppercase tracking-[0.22em] text-[--foreground-soft]">
            {locale === "pt" ? "Resultado inicial" : "Initial result"}
          </p>
          <h3 className="mt-3 font-serif text-3xl text-[--foreground]">{result.label}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[--foreground-muted]">
            {locale === "pt"
              ? result.description
              : activeGroup.id === "8-12"
                ? result.label === "Starter"
                  ? "The child is starting to recognize basic words and structures. The ideal path is to work with vocabulary, listening and short sentences with plenty of support."
                  : result.label === "Básico em desenvolvimento"
                    ? "There is already a good initial foundation. The next step is to expand vocabulary, improve reading confidence and practice fuller answers."
                    : "There is already good understanding for this age range. It is worth investing in conversation, vocabulary expansion and more autonomous sentence building."
                : result.label === "A1-A2"
                  ? "There is an initial foundation in English. The focus now should be on consolidating basic structures, expanding vocabulary and building confidence to communicate."
                  : result.label === "A2-B1"
                    ? "There is already a good understanding of everyday situations. The next step is to develop more fluency, autonomy and consistency in speaking."
                    : "The student already shows stronger repertoire and comprehension. It is worth deepening conversation, accuracy and the use of English in more demanding contexts."}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[--foreground-muted]">
            {locale === "pt"
              ? `Na primeira aula, a Beatriz pode validar esse ponto de partida com mais profundidade e indicar o melhor caminho para ${activeGroup.label.toLowerCase()}.`
              : `In the first lesson, Beatriz can validate this starting point in more depth and indicate the best path for ${
                  activeGroup.id === "8-12" ? "08 to 12 years old" : "students older than 12"
                }.`}
          </p>
        </Card>
      ) : null}
    </div>
  );
}
