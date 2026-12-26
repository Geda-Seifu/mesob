"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import type { Outline } from "@/lib/outline";
import { useProgress } from "@/lib/progress";

/** Lesson list beside every lesson. The current stage starts open. */
export function CourseNav({ outline, current }: { outline: Outline; current: string }) {
  const { done } = useProgress();
  return (
    <div className="text-[0.95rem]">
      {outline.map((stage, i) => (
        <details key={stage.id} data-stage={i} open={stage.lessons.some((l) => l.slug === current)} className="border-b py-1 last:border-b-0">
          <summary className="flex min-h-11 list-none items-center gap-2 font-semibold [&::-webkit-details-marker]:hidden">
            <span aria-hidden className="bg-dye size-3 shrink-0 rounded-full" />
            <span className="flex-1">{stage.title}</span>
            <span className="text-soft text-sm font-normal tabular-nums">
              {stage.lessons.filter((l) => done.includes(l.slug)).length}/{stage.lessons.length}
            </span>
          </summary>
          <ul className="pb-2">
            {stage.lessons.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/learn/${l.slug}`}
                  aria-current={l.slug === current ? "page" : undefined}
                  className="hover:bg-raised aria-[current=page]:bg-dye-wash flex min-h-10 items-center gap-2 rounded-md py-1.5 pr-2 pl-5 leading-snug aria-[current=page]:font-semibold"
                >
                  <span className="flex-1">{l.title}</span>
                  {done.includes(l.slug) && <Check className="text-dye size-4 shrink-0" aria-label="done" />}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
