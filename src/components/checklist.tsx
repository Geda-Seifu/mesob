"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import { setDone, toggleCheck, useProgress } from "@/lib/progress";

export function Checklist({ slug, items, next }: { slug: string; items: string[]; next: { slug: string; title: string } | null }) {
  const progress = useProgress();
  const checks = progress.checks[slug] ?? [];
  const done = progress.done.includes(slug);
  return (
    <div className="bg-dye-wash rounded-xl p-5 sm:p-7">
      <ul className="grid gap-1">
        {items.map((item, i) => (
          <li key={item}>
            <label className="flex min-h-11 items-start gap-3 py-2">
              <input type="checkbox" className="mt-1 size-5 shrink-0" checked={checks.includes(i)} onChange={() => toggleCheck(slug, i)} />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" aria-pressed={done} className={`btn ${done ? "btn-quiet" : "btn-dye"}`} onClick={() => setDone(slug, !done)}>
          {done && <Check className="size-5" aria-hidden />}
          {done ? "Lesson done" : "Mark lesson as done"}
        </button>
        {next ? (
          <Link href={`/learn/${next.slug}`} className="link font-semibold">Next: {next.title}</Link>
        ) : (
          <Link href="/capstone" className="link font-semibold">Next: capstone projects</Link>
        )}
      </div>
    </div>
  );
}
