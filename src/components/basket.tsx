"use client";

import Link from "next/link";
import { useState } from "react";

import type { Outline } from "@/lib/outline";
import { useProgress } from "@/lib/progress";

const C = 300;
const FIRST = 82;
const STEP = 31;

const point = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
};

function arc(r: number, from: number, to: number) {
  return `M ${point(r, from)} A ${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${point(r, to)}`;
}

/**
 * The course drawn as a mesob seen from above. Each ring is a stage, each
 * stretch of coil a lesson. Finishing a lesson pulls its stitches tight.
 */
export function Basket({ outline }: { outline: Outline }) {
  const { done } = useProgress();
  const [active, setActive] = useState<{ title: string; number: number } | null>(null);
  const total = outline.reduce((n, s) => n + s.lessons.length, 0);
  const count = outline.reduce((n, s) => n + s.lessons.filter((l) => done.includes(l.slug)).length, 0);

  return (
    <div className="mx-auto w-full max-w-[36rem]">
      <svg viewBox="0 0 600 600" className="basket block w-full" role="group" aria-label="Course map. Each piece of the basket is a lesson.">
        <circle cx={C} cy={C} r={298} fill="var(--ink)" />
        <circle cx={C} cy={C} r={64} fill="var(--straw)" />
        <text x={C} y={C - 4} textAnchor="middle" fontSize="34" fontWeight="800" fill="var(--ink)">
          {count}/{total}
        </text>
        <text x={C} y={C + 22} textAnchor="middle" fontSize="17" fontWeight="600" fill="var(--ink)">
          lessons done
        </text>
        {outline.map((stage, i) => {
          const r = FIRST + i * STEP;
          const slice = 360 / stage.lessons.length;
          const gap = 360 / r; // about six units wide on every ring
          return (
            <g key={stage.id} data-stage={i}>
              {stage.lessons.map((l, j) => {
                const d = arc(r, j * slice + gap / 2 + i * 17, (j + 1) * slice - gap / 2 + i * 17);
                const isDone = done.includes(l.slug);
                const show = () => setActive({ title: l.title, number: l.number });
                return (
                  <Link
                    key={l.slug}
                    href={`/learn/${l.slug}`}
                    className="coil-link"
                    aria-label={`Lesson ${l.number}: ${l.title}${isDone ? ", done" : ""}`}
                    onMouseEnter={show}
                    onMouseLeave={() => setActive(null)}
                    onFocus={show}
                    onBlur={() => setActive(null)}
                  >
                    <path d={d} fill="none" stroke="var(--straw)" strokeWidth={26} className="coil-base" />
                    <path d={d} fill="none" stroke="var(--dye)" strokeWidth={26} strokeDasharray={isDone ? "9 1.2" : "4.5 5.7"} className="coil" />
                  </Link>
                );
              })}
            </g>
          );
        })}
      </svg>
      <p aria-hidden className="mt-3 min-h-7 text-center text-lg font-semibold">
        {active ? `${active.number}. ${active.title}` : "Each ring is a stage, each section a lesson."}
      </p>
    </div>
  );
}
