"use client";

import { useState } from "react";

import type { Quiz as Question } from "@/content/types";
import { useProgress } from "@/lib/progress";

import { Quiz } from "./quiz";

const SIZE = 20;

function sample<T>(items: T[], n: number): T[] {
  const pool = [...items];
  for (let i = 0; i < n && i < pool.length; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n);
}

export function MixedTest() {
  const last = useProgress().quiz["mixed-test"];
  const [round, setRound] = useState(0);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");

  const start = async () => {
    setState("loading");
    try {
      const { LESSONS } = await import("@/content");
      setQuestions(sample(LESSONS.flatMap((r) => r.lesson.quiz), SIZE));
      setRound((r) => r + 1);
      setState("idle");
      window.scrollTo({ top: 0 });
    } catch {
      setState("failed");
    }
  };

  if (questions)
    return <div className="max-w-3xl"><Quiz key={round} questions={questions} id="mixed-test" onRestart={start} /></div>;

  return (
    <div>
      {last && <p className="mb-4 text-lg">Your last score: <strong>{last.score} of {last.total}</strong>.</p>}
      <button type="button" className="btn min-h-12 px-5" disabled={state === "loading"} onClick={start}>{state === "loading" ? "Preparing" : "Start the test"}</button>
      {state === "failed" && <p role="alert" className="mt-3">The questions couldn&apos;t load. Check your connection and try again.</p>}
    </div>
  );
}
