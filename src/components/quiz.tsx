"use client";

import { useState } from "react";

import type { Quiz as Question } from "@/content/types";
import { saveQuiz } from "@/lib/progress";

/** Answers lock on first choice, so the score means something. */
export function Quiz({ questions, id, onRestart }: { questions: Question[]; id: string; onRestart?: () => void }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const score = questions.filter((q, i) => picked[i] === q.answer).length;
  const finished = answered === questions.length;

  const pick = (i: number, option: number) => {
    if (i in picked) return;
    const next = { ...picked, [i]: option };
    setPicked(next);
    if (Object.keys(next).length === questions.length)
      saveQuiz(id, questions.filter((q, n) => next[n] === q.answer).length, questions.length);
  };

  return (
    <div>
      <ol className="grid gap-8">
        {questions.map((q, i) => {
          const choice = picked[i];
          const locked = choice !== undefined;
          return (
            <li key={i}>
              <fieldset>
                <legend className="mb-3 text-lg font-semibold">
                  {i + 1}. {q.q}
                </legend>
                <div className="grid gap-2">
                  {q.options.map((o, n) => {
                    const right = locked && n === q.answer;
                    const wrong = locked && n === choice && n !== q.answer;
                    return (
                      <label
                        key={n}
                        className={`flex min-h-12 items-center gap-3 rounded-lg border-[1.5px] px-4 py-2 has-focus-visible:outline-3 ${
                          right ? "border-[var(--d1)] font-semibold" : wrong ? "border-[var(--d6)]" : locked ? "opacity-65" : "hover:bg-raised"
                        }`}
                      >
                        <input type="radio" name={`${id}-${i}`} checked={choice === n} disabled={locked} onChange={() => pick(i, n)} className="size-4 shrink-0" />
                        <span>
                          {o}
                          {right && <span className="text-[var(--d1)]"> (correct)</span>}
                          {wrong && <span className="text-[var(--d6)]"> (your answer)</span>}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <p aria-live="polite" className={locked ? "mt-3" : ""}>
                {locked && (
                  <>
                    <strong>{choice === q.answer ? "Right." : "Not quite."}</strong> {q.why}
                  </>
                )}
              </p>
            </li>
          );
        })}
      </ol>
      {finished && (
        <div className="bg-raised mt-8 flex flex-wrap items-center gap-4 rounded-lg p-5" role="status">
          <p className="mr-auto text-lg font-semibold">
            {score} of {questions.length} correct.{" "}
            {score / questions.length >= 0.8 ? "You know this." : "Reread the parts you missed, then try again."}
          </p>
          <button type="button" className="btn btn-quiet" onClick={() => (onRestart ? onRestart() : setPicked({}))}>
            {onRestart ? "New test" : "Try again"}
          </button>
        </div>
      )}
    </div>
  );
}
