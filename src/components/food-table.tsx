"use client";

import { useState } from "react";

import { HalalCheck } from "@/components/halal";
import { DAILY, FOODS, type Food, type Nutrient, WORLD_FOODS, amount, isPlant, richIn } from "@/lib/foods";

const GROUPS = [["all", "All foods"], ["grain", "Staples"], ["legume", "Legumes"], ["nut", "Nuts and seeds"], ["animal", "Animal foods"], ["produce", "Vegetables and fruit"], ["fat", "Fats"], ["limit", "Keep small"]];
const NAMES: Record<Nutrient, [string, string]> = {
  kcal: ["Energy", "kcal"], protein: ["Protein", "g"], carbs: ["Carbohydrate", "g"], fat: ["Fat", "g"], fibre: ["Fibre", "g"], iron: ["Iron", "mg"], calcium: ["Calcium", "mg"], zinc: ["Zinc", "mg"],
  potassium: ["Potassium", "mg"], magnesium: ["Magnesium", "mg"], vitC: ["Vitamin C", "mg"], vitA: ["Vitamin A", "µg"], folate: ["Folate", "µg"], b12: ["Vitamin B12", "µg"], sodium: ["Sodium", "mg"],
};
const ALL = Object.keys(NAMES) as Nutrient[];

const show = (v: number | null) => (v === null ? "no data" : v === 0 ? "0" : v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString("en"));
const PLACES = { all: [...FOODS, ...WORLD_FOODS], market: FOODS, world: WORLD_FOODS };
const perKcal = (f: Food) => (f.per100.protein ?? 0) / Math.max(f.per100.kcal ?? 1, 1);

export function FoodTable() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [sort, setSort] = useState<"group" | "light" | "lean" | Nutrient>("group");
  const [basis, setBasis] = useState<"portion" | "100">("portion");
  const [plant, setPlant] = useState(false);
  const [place, setPlace] = useState<keyof typeof PLACES>("all");

  const grams = (f: Food) => (basis === "portion" ? f.grams : 100);
  const q = query.trim().toLowerCase();
  const foods = PLACES[place].filter((f) => (group === "all" || f.group === group) && (!plant || isPlant(f)) && (!q || f.name.toLowerCase().includes(q) || f.am.includes(q)));
  if (sort === "light") foods.sort((a, b) => a.per100.kcal! - b.per100.kcal!);
  else if (sort === "lean") foods.sort((a, b) => perKcal(b) - perKcal(a));
  else if (sort !== "group") foods.sort((a, b) => (amount(b, sort, grams(b)) ?? -1) - (amount(a, sort, grams(a)) ?? -1));

  // The third figure follows the sort, so the reason for the order is always visible.
  const third: Nutrient = sort in NAMES && sort !== "kcal" && sort !== "protein" ? (sort as Nutrient) : "fibre";
  const columns: Nutrient[] = ["kcal", "protein", third];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="block"><span className="mb-1 block font-medium">Find a food</span><input type="search" className="field-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="lentils, እንቁላል" /></label>
        <label className="block"><span className="mb-1 block font-medium">From</span>
          <select className="field-input" value={place} onChange={(e) => setPlace(e.target.value as typeof place)}><option value="all">Everywhere</option><option value="market">Ethiopian market</option><option value="world">Supermarket, imported</option></select>
        </label>
        <label className="block"><span className="mb-1 block font-medium">Group</span>
          <select className="field-input" value={group} onChange={(e) => setGroup(e.target.value)}>{GROUPS.map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select>
        </label>
        <label className="block"><span className="mb-1 block font-medium">Order by</span>
          <select className="field-input" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
            <option value="group">Food group</option>
            <optgroup label="For your goal">
              <option value="light">Losing: least energy per gram</option>
              <option value="lean">Losing: most protein per calorie</option>
              <option value="kcal">Gaining: most energy</option>
            </optgroup>
            <optgroup label="Most of a nutrient">{ALL.filter((n) => n !== "kcal").map((n) => <option key={n} value={n}>{NAMES[n][0]}</option>)}</optgroup>
          </select>
        </label>
        <label className="block"><span className="mb-1 block font-medium">Amount</span>
          <select className="field-input" value={basis} onChange={(e) => setBasis(e.target.value as typeof basis)}><option value="portion">A usual portion</option><option value="100">100 grams</option></select>
        </label>
      </div>
      <label className="mt-3 flex min-h-11 items-center gap-2"><input type="checkbox" className="size-5" checked={plant} onChange={(e) => setPlant(e.target.checked)} />Fasting foods only (no animal food)</label>

      <div className="text-muted mt-4 grid grid-cols-[minmax(0,1fr)_3.25rem_3.75rem_4.75rem] gap-x-2 border-b pb-2 text-sm sm:grid-cols-[1fr_6rem_6rem_7rem] sm:text-[0.9375rem]" aria-hidden>
        <span>Food</span>{columns.map((n) => <span key={n} className="text-right">{n === "kcal" ? <><span className="sm:hidden">kcal</span><span className="max-sm:hidden">Energy</span></> : NAMES[n][0]}</span>)}
      </div>
      <p className="sr-only" aria-live="polite">{foods.length} foods</p>
      {foods.length === 0 && <p className="text-soft py-6">No food matches. Clear the search or choose another group.</p>}
      <ul>
        {foods.map((f) => {
          const rich = richIn(f);
          return (
            <li key={f.id} id={f.id} className="target:bg-leaf-wash border-b">
              <details>
                <summary className="row grid list-none grid-cols-[minmax(0,1fr)_3.25rem_3.75rem_4.75rem] gap-x-2 py-3 leading-snug wrap-anywhere sm:grid-cols-[1fr_6rem_6rem_7rem] [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="font-medium">{f.name}</span> <span lang="am" className="text-muted">{f.am}</span>
                    <span className="text-soft block text-[0.9375rem]">{basis === "portion" ? `${f.portion}, ${f.grams} g` : "100 g"}</span>
                    {rich.length > 0 && <span className="text-leaf block text-[0.9375rem]">High in {rich.map((n) => DAILY[n]!.name.replace("Vitamin", "vitamin")).map((n) => (n.startsWith("vitamin") ? n : n.toLowerCase())).join(", ")}</span>}
                    <HalalCheck ids={[f.id]} className="mt-1 block" />
                  </span>
                  {columns.map((n) => {
                    const v = amount(f, n, grams(f));
                    return <span key={n} className="text-right tabular-nums"><span className="sr-only">{NAMES[n][0]} </span>{show(v)}{v !== null && <span className={`text-muted text-sm ${n === "kcal" ? "max-sm:sr-only" : ""}`}> {NAMES[n][1]}</span>}</span>;
                  })}
                </summary>
                <dl className="text-[0.9375rem] grid grid-cols-2 gap-x-8 pb-4 sm:grid-cols-3 lg:grid-cols-5">
                  {ALL.map((n) => {
                    const v = amount(f, n, grams(f));
                    return <div key={n} className="flex justify-between gap-2 border-t py-1.5"><dt className="text-soft">{NAMES[n][0]}</dt><dd className="tabular-nums">{show(v)}{v !== null && ` ${NAMES[n][1]}`}</dd></div>;
                  })}
                </dl>
                {f.estimate && <p className="text-soft pb-4 text-[0.9375rem]">Our estimate from teff flour, taking 42 g of flour in 100 g of injera. Fermentation and mixed flours change it.</p>}
                {f.flags.includes("fortified") && <p className="text-soft pb-4 text-[0.9375rem]">Measured on a US product with added iron and folic acid. Yours may have less.</p>}
              </details>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
