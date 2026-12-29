import type { Recipe, Version } from "../content/recipes.ts";
import { SERVES } from "../content/recipes.ts";
import { type Item, getFood, isPlant, totals } from "./foods.ts";

export function withVersion(items: Item[], v: Version): Item[] {
  const change = new Map(v.set);
  const kept = items.map(([id, g]): Item => [id, change.get(id) ?? g]);
  const added = v.set.filter(([id]) => !items.some(([x]) => x === id));
  return [...kept, ...added].filter(([, g]) => g > 0);
}

/** Per person. Salt is worked out from sodium. */
export function perServing(items: Item[]) {
  const t = totals(items);
  return { kcal: t.kcal / SERVES, protein: t.protein / SERVES, fat: t.fat / SERVES, fibre: t.fibre / SERVES, iron: t.iron / SERVES, salt: t.sodium / 400 / SERVES };
}

export const isFasting = (r: Pick<Recipe, "items">) => r.items.every(([id]) => isPlant(getFood(id)));
