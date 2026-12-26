"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import type { Outline } from "@/lib/outline";
import { useProgress } from "@/lib/progress";

export function StageLessons({ lessons }: { lessons: Outline[number]["lessons"] }) {
  const { done } = useProgress();
  return (
    <ol className="self-start border-b">
      {lessons.map((l) => {
        const isDone = done.includes(l.slug);
        return (
          <li key={l.slug} className="border-t">
            <Link href={`/learn/${l.slug}`} className="row -mx-3 grid grid-cols-[1.75rem_1fr_auto] items-baseline gap-x-3 px-3 py-4">
              <span className="text-muted text-[0.9375rem] tabular-nums">{l.number}</span>
              <span>
                <span className="block text-lg leading-snug font-medium">{l.title}</span>
                <span className="text-soft mt-0.5 block">{l.summary}</span>
              </span>
              {isDone ? (
                <span className="text-leaf inline-flex items-center gap-1.5 text-[0.9375rem]"><Check className="size-4" aria-hidden />Done</span>
              ) : (
                <span className="text-muted text-[0.9375rem] whitespace-nowrap tabular-nums">{l.hours} h</span>
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
