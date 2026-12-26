"use client";

import Link from "next/link";
import { useState } from "react";

type Row = { slug: string; name: string; am: string; line: string; minutes: number; kcal: number; protein: number; fasting: boolean };

const FILTERS: [string, string, (r: Row) => boolean][] = [
  ["all", "All", () => true],
  ["fasting", "Fasting", (r) => r.fasting],
  ["protein", "15 g protein or more", (r) => r.protein >= 15],
  ["quick", "Under 30 minutes", (r) => r.minutes < 30],
];

export function RecipeList({ rows }: { rows: Row[] }) {
  const [filter, setFilter] = useState("all");
  const shown = rows.filter(FILTERS.find(([id]) => id === filter)![2]);
  return (
    <>
      <fieldset className="mb-6 flex flex-wrap gap-2">
        <legend className="sr-only">Show</legend>
        {FILTERS.map(([id, label]) => (
          <label key={id} className="choice"><input type="radio" name="filter" className="sr-only" checked={filter === id} onChange={() => setFilter(id)} />{label}</label>
        ))}
      </fieldset>
      <ul className="grid gap-x-12 border-b md:grid-cols-2">
        {shown.map((r) => (
          <li key={r.slug} className="border-t">
            <Link href={`/recipes/${r.slug}`} className="row -mx-3 block h-full px-3 py-4">
              <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-lg font-medium">{r.name} <span lang="am" className="text-muted ml-1 text-base font-normal">{r.am}</span></span>
                <span className="text-leaf tabular-nums">{r.kcal} kcal, {r.protein} g protein</span>
              </span>
              <span className="text-soft block">{r.line}. {r.minutes} minutes{r.fasting && ", fasting"}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
