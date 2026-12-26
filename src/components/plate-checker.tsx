"use client";

import { useState } from "react";

import { FOOD_GROUPS, groupsCovered } from "@/lib/nutrition";

import { Flower } from "./flower";

export function PlateChecker() {
  const [mode, setMode] = useState<"meal" | "day">("meal");
  const [fasting, setFasting] = useState(false);
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set());

  const animalFoods: readonly string[] = FOOD_GROUPS.flatMap((g) => [...g.animal]);
  const counted = fasting ? new Set([...picked].filter((f) => !animalFoods.includes(f))) : picked;
  const covered = groupsCovered(counted);
  const goal = mode === "meal" ? 4 : fasting ? 5 : 6;
  const missing = FOOD_GROUPS.filter((g) => !covered.includes(g.id) && (!fasting || g.foods.length > 0));

  const toggle = (food: string) => {
    const next = new Set(picked);
    if (!next.delete(food)) next.add(food);
    setPicked(next);
  };

  let verdict = "Tick the foods on your plate.";
  if (covered.length >= goal) verdict = mode === "meal" ? "A diverse meal. That meets the guideline." : fasting ? "All five plant groups. A strong fasting day." : "All six groups today. That meets the guideline.";
  else if (covered.length > 0) verdict = `${goal - covered.length} more ${goal - covered.length === 1 ? "group" : "groups"} to go. Try ${missing.slice(0, 2).map((g) => ([...g.foods, ...g.animal][0] ?? g.name).toLowerCase()).join(" or ")}.`;

  const radio = "choice";

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_23rem] lg:gap-16">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <label className={radio}><input type="radio" name="mode" className="sr-only" checked={mode === "meal"} onChange={() => setMode("meal")} />One meal</label>
          <label className={radio}><input type="radio" name="mode" className="sr-only" checked={mode === "day"} onChange={() => setMode("day")} />Whole day</label>
          <label className="flex min-h-11 items-center gap-2 px-2"><input type="checkbox" className="size-5" checked={fasting} onChange={(e) => setFasting(e.target.checked)} />Fasting day (no animal foods)</label>
          {picked.size > 0 && <button type="button" className="link min-h-11 px-2" onClick={() => setPicked(new Set())}>Clear</button>}
        </div>
        {FOOD_GROUPS.map((g) => {
          const foods = fasting ? g.foods : [...g.foods, ...g.animal];
          if (!foods.length) return null;
          return (
            <fieldset key={g.id} className="mt-8 border-t pt-6">
              <legend className="float-left mb-3 w-full text-lg font-medium">{g.name} <span lang="am" className="text-muted ml-1 text-base font-normal">{g.am}</span></legend>
              <div className="clear-both flex flex-wrap gap-2">
                {foods.map((f) => (
                  <label key={f} className="choice">
                    <input type="checkbox" className="sr-only" checked={picked.has(f)} onChange={() => toggle(f)} />{f}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        })}
      </div>

      <div className="order-first lg:order-none">
        <div className="panel p-6 sm:p-8 lg:sticky lg:top-24">
          <Flower
            filled={FOOD_GROUPS.map((g) => covered.includes(g.id))}
            count={covered.length}
            className="mx-auto w-full max-w-60 lg:max-w-72"
            label={`${covered.length} food groups covered: ${FOOD_GROUPS.filter((g) => covered.includes(g.id)).map((g) => g.name).join(", ") || "none yet"}`}
          />
          <p className="mt-6 text-center text-xl leading-snug font-medium" aria-live="polite">{verdict}</p>
          <p className="text-soft mt-3 text-center">This checks variety. It doesn&apos;t measure amounts. A petal can be filled by a spoonful, so look at your portions as well.</p>
          {fasting && mode === "day" && <p className="text-soft mt-3 text-center">Without animal foods, the most you can reach is five groups. Over long fasts, keep B12 and calcium in mind.</p>}
        </div>
      </div>
    </div>
  );
}
