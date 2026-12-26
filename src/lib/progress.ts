"use client";

import { useSyncExternalStore } from "react";

/** Progress lives only in this browser. Nothing is sent anywhere. */
export type Progress = { done: string[] };

const KEY = "mesob.progress.v1";
const EMPTY: Progress = { done: [] };

let cache: Progress | null = null;
const listeners = new Set<() => void>();

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Accepts anything (old data, a hand-edited backup) and keeps only what fits. */
export function parseProgress(raw: unknown): Progress {
  if (!isRecord(raw)) return EMPTY;
  const done = Array.isArray(raw.done) ? raw.done.filter((x): x is string => typeof x === "string") : [];
  return { done: [...new Set(done)] };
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
  write({ done: done ? [...new Set([...p.done, slug])] : p.done.filter((s) => s !== slug) });
}

export const replaceProgress = (raw: unknown) => write(parseProgress(raw));
export const exportProgress = () => JSON.stringify(read(), null, 2);
