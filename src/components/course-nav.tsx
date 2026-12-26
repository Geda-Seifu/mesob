"use client";

import { Check, ChevronRight } from "lucide-react";
import Link from "next/link";

import type { Outline } from "@/lib/outline";
import { useProgress } from "@/lib/progress";

/** Lesson list beside every lesson. The current stage starts open. */
export function CourseNav({ outline, current }: { outline: Outline; current: string }) {
  const { done } = useProgress();
  return (
    <div className="grid gap-0.5 text-[0.9375rem]">
      {outline.map((stage) => (
        <details key={stage.id} open={stage.lessons.some((l) => l.slug === current)} className="group">
          <summary className="row flex min-h-10 list-none items-center gap-2 px-2 leading-snug font-medium [&::-webkit-details-marker]:hidden">
            <ChevronRight className="text-muted size-4 shrink-0 transition-transform group-open:rotate-90" strokeWidth={1.75} aria-hidden />
            <span className="flex-1 py-1.5">{stage.title}</span>
            <span className="text-muted text-[0.8125rem] font-normal tabular-nums">
              {stage.lessons.filter((l) => done.includes(l.slug)).length}/{stage.lessons.length}
            </span>
          </summary>
          <ul className="grid gap-0.5 pt-0.5 pb-3">
            {stage.lessons.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/learn/${l.slug}`}
                  aria-current={l.slug === current ? "page" : undefined}
                  className="row text-soft aria-[current=page]:bg-leaf-wash aria-[current=page]:text-leaf flex min-h-9 items-center gap-2 py-1.5 pr-2 pl-8 leading-snug aria-[current=page]:font-medium"
                >
                  <span className="flex-1">{l.title}</span>
                  {done.includes(l.slug) && <Check className="text-leaf size-4 shrink-0" aria-label="done" />}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
