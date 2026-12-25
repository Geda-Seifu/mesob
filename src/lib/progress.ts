"use client";

import { useSyncExternalStore } from "react";

/** Progress lives only in this browser. Nothing is sent anywhere. */
export type Progress = {
  done: string[];
  checks: Record<string, number[]>;
  quiz: Record<string, { score: number; total: number }>;
};

const KEY = "mesob.progress.v1";
const EMPTY: Progress = { done: [], checks: {}, quiz: {} };

let cache: Progress | null = null;
const listeners = new Set<() => void>();

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Accepts anything (old data, a hand-edited backup) and keeps only what fits. */
export function parseProgress(raw: unknown): Progress {
  if (!isRecord(raw)) return EMPTY;
  const done = Array.isArray(raw.done) ? raw.done.filter((x): x is string => typeof x === "string") : [];
  const checks: Progress["checks"] = {};
  if (isRecord(raw.checks))
    for (const [k, v] of Object.entries(raw.checks))
      if (Array.isArray(v)) checks[k] = v.filter((n): n is number => Number.isInteger(n));
  const quiz: Progress["quiz"] = {};
  if (isRecord(raw.quiz))
    for (const [k, v] of Object.entries(raw.quiz))
      if (isRecord(v) && typeof v.score === "number" && typeof v.total === "number")
        quiz[k] = { score: v.score, total: v.total };
  return { done: [...new Set(done)], checks, quiz };
}

function read(): Progress {
  if (cache) return cache;
  try {
    cache = parseProgress(JSON.parse(localStorage.getItem(KEY) ?? "null"));
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode or full storage: progress still works until the tab closes.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      cache = null;
      listener();
    }
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useProgress = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function setDone(slug: string, done: boolean) {
  const p = read();
  write({ ...p, done: done ? [...new Set([...p.done, slug])] : p.done.filter((s) => s !== slug) });
}

export function toggleCheck(slug: string, index: number) {
  const p = read();
  const now = p.checks[slug] ?? [];
  const next = now.includes(index) ? now.filter((i) => i !== index) : [...now, index];
  write({ ...p, checks: { ...p.checks, [slug]: next } });
}

export function saveQuiz(key: string, score: number, total: number) {
  const p = read();
  write({ ...p, quiz: { ...p.quiz, [key]: { score, total } } });
}

export const replaceProgress = (raw: unknown) => write(parseProgress(raw));
export const exportProgress = () => JSON.stringify(read(), null, 2);
