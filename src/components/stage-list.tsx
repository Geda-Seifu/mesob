"use client";

import { Check } from "lucide-react";
import Link from "next/link";

import type { Outline } from "@/lib/outline";
import { useProgress } from "@/lib/progress";

export function StageList({ outline }: { outline: Outline }) {
  const { done } = useProgress();
  return (
    <div className="mt-10">
      {outline.map((stage, i) => (
        <section key={stage.id} data-stage={i} className="grid gap-6 border-t py-10 lg:grid-cols-[20rem_1fr] lg:gap-12">
          <div>
            <h3 className="text-dye text-2xl">
              {i + 1}. {stage.title}
            </h3>
            <p lang="am" className="text-soft mt-1 font-semibold">{stage.am}</p>
            <p className="mt-3 max-w-[45ch]">{stage.goal}</p>
          </div>
          <ol>
            {stage.lessons.map((l) => (
              <li key={l.slug}>
                <Link href={`/learn/${l.slug}`} className="hover:bg-dye-wash grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 rounded-lg px-3 py-3">
                  <span className="text-soft tabular-nums">{l.number}</span>
                  <span>
                    <span className="text-lg font-semibold">{l.title}</span>
                    <span className="text-soft block">{l.summary}</span>
                  </span>
                  {done.includes(l.slug) ? (
                    <span className="text-dye inline-flex items-center gap-1 font-semibold"><Check className="size-4" aria-hidden /> Done</span>
                  ) : (
                    <span className="text-soft text-sm whitespace-nowrap">{l.hours} h</span>
                  )}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
