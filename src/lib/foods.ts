import data from "../content/foods.json" with { type: "json" };

/** Per 100 g. `null` means the database has no value, which isn't the same as zero. */
export type Nutrients = Record<
  "kcal" | "protein" | "carbs" | "fat" | "fibre" | "iron" | "calcium" | "zinc" | "potassium" | "magnesium" | "vitC" | "vitA" | "folate" | "b12" | "sodium",
  number | null
>;
export type Nutrient = keyof Nutrients;
export type Food = {
  id: string; fdc: number; name: string; am: string; grams: number; portion: string; group: string; estimate?: boolean; flags: string[]; per100: Nutrients;
};

export const FOODS = data as Food[];
const byId = new Map(FOODS.map((f) => [f.id, f]));

/** US daily values, the ones food labels use. */
export const DAILY: Partial<Record<Nutrient, { name: string; unit: string; dv: number }>> = {
  protein: { name: "Protein", unit: "g", dv: 50 },
  fibre: { name: "Fibre", unit: "g", dv: 28 },
  iron: { name: "Iron", unit: "mg", dv: 18 },
  calcium: { name: "Calcium", unit: "mg", dv: 1300 },
  zinc: { name: "Zinc", unit: "mg", dv: 11 },
  potassium: { name: "Potassium", unit: "mg", dv: 4700 },
  magnesium: { name: "Magnesium", unit: "mg", dv: 420 },
  vitC: { name: "Vitamin C", unit: "mg", dv: 90 },
  vitA: { name: "Vitamin A", unit: "µg", dv: 900 },
  folate: { name: "Folate", unit: "µg", dv: 400 },
  b12: { name: "Vitamin B12", unit: "µg", dv: 2.4 },
};

/** 20% of the daily value in a portion counts as high on a US label. */
export const richIn = (f: Food) =>
  (Object.keys(DAILY) as Nutrient[]).filter((n) => ((f.per100[n] ?? 0) * f.grams) / 100 >= 0.2 * DAILY[n]!.dv);

export type Item = [foodId: string, grams: number];

export function totals(items: Item[]) {
  const sum = { kcal: 0, protein: 0, fibre: 0, iron: 0 };
  for (const [id, grams] of items) {
    const food = byId.get(id);
    if (!food) throw new Error(`Unknown food ${id}`);
    for (const k of Object.keys(sum) as (keyof typeof sum)[]) sum[k] += ((food.per100[k] ?? 0) * grams) / 100;
  }
  return sum;
}

export const itemsText = (items: Item[]) => items.map(([id, g]) => `${byId.get(id)!.name.replace(/ \(.*\)|, .*/, "").toLowerCase()} ${g} g`).join(", ");

export const isPlant = (f: Food) => f.group !== "animal" && !f.flags.includes("animal");
export const amount = (f: Food, n: Nutrient, grams: number) => (f.per100[n] === null ? null : (f.per100[n]! * grams) / 100);

/** Foods with the most of a nutrient in a usual portion. */
export const bestFor = (n: Nutrient, count: number, plantOnly = false) =>
  FOODS.filter((f) => f.group !== "limit" && (!plantOnly || isPlant(f)))
    .sort((a, b) => (amount(b, n, b.grams) ?? 0) - (amount(a, n, a.grams) ?? 0))
    .slice(0, count);
