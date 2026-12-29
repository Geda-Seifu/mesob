import data from "../content/foods.json" with { type: "json" };
import worldData from "../content/world-foods.json" with { type: "json" };
import rawData from "../content/ingredients.json" with { type: "json" };

/** Per 100 g. `null` means the database has no value, which isn't the same as zero. */
export type Nutrients = Record<
  "kcal" | "protein" | "carbs" | "fat" | "fibre" | "iron" | "calcium" | "zinc" | "potassium" | "magnesium" | "vitC" | "vitA" | "folate" | "b12" | "sodium",
  number | null
>;
export type Nutrient = keyof Nutrients;
export type Food = {
  id: string; fdc: number; name: string; am: string; grams: number; portion: string; group: string; estimate?: boolean; flags: string[]; per100: Nutrients;
  /** Household measure: one, many, and the grams in one. */
  unit?: [one: string, many: string, grams: number];
};

export const FOODS = data as Food[];
/** Imported and supermarket foods. Kept apart, so the rankings on the food page stay about food from any market. */
export const WORLD_FOODS = worldData as Food[];
/** Raw and dry ingredients, only used by the recipes. */
export const INGREDIENTS = rawData as Food[];
const byId = new Map([...FOODS, ...WORLD_FOODS, ...INGREDIENTS].map((f) => [f.id, f]));

export function getFood(id: string) {
  const food = byId.get(id);
  if (!food) throw new Error(`Unknown food ${id}`);
  return food;
}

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

/** Any nutrient over a whole day. A missing value counts as zero, so these are floors. */
export const sumOf = (items: Item[], n: Nutrient) => items.reduce((t, [id, g]) => t + ((getFood(id).per100[n] ?? 0) * g) / 100, 0);

export function totals(items: Item[]) {
  const sum = { kcal: 0, protein: 0, fat: 0, fibre: 0, iron: 0, sodium: 0 };
  for (const [id, grams] of items) {
    const food = getFood(id);
    for (const k of Object.keys(sum) as (keyof typeof sum)[]) sum[k] += ((food.per100[k] ?? 0) * grams) / 100;
  }
  return sum;
}

export const shortName = (f: Food) => f.name.replace(/ \(.*\)/, "").replace(/, .*/, "").toLowerCase();

const PART = ["", "¼", "½", "¾"];

/** Cups, injera and avocado divide into quarters. A spoon or a tomato only into halves. Three teaspoons become a tablespoon. */
export function measure(f: Food, grams: number) {
  if (!f.unit) return null;
  let [one, many, size] = f.unit;
  if (one === "teaspoon" && grams / size >= 3) [one, many, size] = ["tablespoon", "tablespoons", size * 3];
  const parts = /cup|injera/.test(one) || f.id === "avocado" || f.id === "salt" ? 4 : 2;
  const exact = grams / size;
  const n = exact > 3 ? Math.round(exact) : Math.max(1, Math.round(exact * parts)) / parts;
  return { n, grams: n * size, text: `${Math.floor(n) || ""}${PART[(n % 1) * 4]} ${n > 1 ? many : one}`.trim() };
}

/** "½ large injera", "1 cup lentils", "2 eggs": how the amount is said in a kitchen. */
export function household(id: string, grams: number) {
  const f = getFood(id);
  const m = measure(f, grams);
  const name = shortName(f);
  if (!m) return name;
  if (m.text.endsWith(name)) return m.text;
  // "2 medium tomatoes": when the measure is only a size, the food itself takes the plural.
  const counted = !f.unit![1] || f.unit![0] === f.unit![1];
  return m.n > 1 && counted && !name.endsWith("s") ? `${m.text} ${name}${/(tomato|potato)$/.test(name) ? "es" : "s"}` : `${m.text} ${name}`;
}

export const isPlant = (f: Food) => f.group !== "animal" && !f.flags.includes("animal");
export const amount = (f: Food, n: Nutrient, grams: number) => (f.per100[n] === null ? null : (f.per100[n]! * grams) / 100);

/** Foods with the most of a nutrient in a usual portion. */
export const bestFor = (n: Nutrient, count: number, plantOnly = false) =>
  FOODS.filter((f) => f.group !== "limit" && (!plantOnly || isPlant(f)))
    .sort((a, b) => (amount(b, n, b.grams) ?? 0) - (amount(a, n, a.grams) ?? 0))
    .slice(0, count);
