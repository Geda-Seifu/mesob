"use client";

import { useState } from "react";

import { PHASES } from "@/content/cycle";

const W = 560, H = 150;
const x = (day: number) => ((day - 1) / 28) * W;

/** Schematic hormone levels by day, 0 to 1. The shape is what matters, not the values. */
const OESTROGEN = [[1, 0.1], [5, 0.16], [9, 0.42], [13, 0.95], [15, 0.42], [18, 0.5], [21, 0.62], [25, 0.38], [29, 0.1]];
const PROGESTERONE = [[1, 0.05], [8, 0.05], [13, 0.07], [16, 0.32], [19, 0.74], [22, 0.88], [25, 0.6], [29, 0.05]];

function curve(points: number[][]) {
  const p = points.map(([d, v]) => [x(d), H - v * (H - 14)]);
  // Slope at each point: flat at peaks and dips, so the line never overshoots.
  const step = p.slice(1).map(([px, py], i) => (py - p[i][1]) / (px - p[i][0]));
  const slope = p.map((_, i) => {
    const before = step[i - 1] ?? 0, after = step[i] ?? 0;
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
  });
  return p.slice(1).reduce((path, [px, py], i) => {
    const third = (px - p[i][0]) / 3;
    return `${path} C ${p[i][0] + third} ${p[i][1] + slope[i] * third} ${px - third} ${py - slope[i + 1] * third} ${px} ${py}`;
  }, `M ${p[0].join(" ")}`);
}

export function CycleGuide() {
  const [active, setActive] = useState(0);
  const phase = PHASES[active];
  return (
    <div className="panel overflow-hidden">
      <div className="px-5 pt-5 sm:px-7 sm:pt-7">
        <ul className="text-soft mb-3 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
          <li className="flex items-center gap-2"><span className="bg-leaf h-1 w-5 rounded" aria-hidden />Oestrogen</li>
          <li className="flex items-center gap-2"><span className="bg-petal h-1 w-5 rounded" aria-hidden />Progesterone</li>
          <li className="text-muted">Shape only, on a 28-day cycle</li>
        </ul>
        <svg viewBox={`0 0 ${W} ${H + 4}`} className="block w-full" role="img" aria-label="Oestrogen rises to a peak just before ovulation. Progesterone rises after ovulation. Both fall before the next period.">
          <rect x={x(phase.days[0])} width={x(phase.days[1] + 1) - x(phase.days[0])} height={H + 4} rx="8" fill="var(--leaf-wash)" />
          <path d={curve(OESTROGEN)} fill="none" stroke="var(--leaf)" strokeWidth="3.5" strokeLinecap="round" />
          <path d={curve(PROGESTERONE)} fill="none" stroke="var(--petal)" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 px-5 sm:grid-cols-4 sm:px-7" role="group" aria-label="Phase of the cycle">
        {PHASES.map((p, i) => (
          <button key={p.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="aria-pressed:bg-leaf aria-pressed:text-on-leaf bg-raised rounded-[0.625rem] px-3 py-2 text-left leading-snug transition-colors">
            <span className="block text-[0.9375rem] font-medium">{p.name}</span>
            <span className="text-sm tabular-nums">Days {p.days[0]}–{p.days[1]}</span>
          </button>
        ))}
      </div>
      <dl className="grid gap-x-8 gap-y-4 p-5 sm:grid-cols-2 sm:p-7" aria-live="polite">
        {[["Hormones", phase.hormones], ["Body", phase.body], ["Eat", phase.eat], ["Move", phase.move]].map(([k, v]) => (
          <div key={k}>
            <dt className="font-medium">{k}</dt>
            <dd className="text-soft text-base leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
