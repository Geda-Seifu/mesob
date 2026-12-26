import { type Item, household, totals } from "@/lib/foods";

/** Energy and protein are added up from the food table, never typed by hand. */
export function Amounts({ items }: { items: Item[] }) {
  const t = totals(items);
  return (
    <span className="whitespace-nowrap tabular-nums">
      {(Math.round(t.kcal / 10) * 10).toLocaleString("en")} kcal, {Math.round(t.protein)} g protein
    </span>
  );
}

/** Said in cups and spoons. The grams appear when `ShowGrams` on the page is ticked. */
export function Items({ items }: { items: Item[] }) {
  return items.map(([id, g], i) => (
    <span key={id}>{i > 0 && ", "}{household(id, g)}<span className="grams"> ({Math.round(g)} g)</span></span>
  ));
}

export function ShowGrams() {
  return <label className="flex min-h-11 w-fit items-center gap-2"><input type="checkbox" className="show-grams size-5" />Show grams too</label>;
}

export function MealRow({ name, items, why }: { name: string; items: Item[]; why?: string }) {
  return (
    <li className="border-t py-4">
      <p className="flex flex-wrap items-baseline justify-between gap-x-6">
        <span className="text-lg font-medium">{name}</span>
        <span className="text-leaf"><Amounts items={items} /></span>
      </p>
      {why && <p className="mt-1">{why}</p>}
      <p className="text-soft mt-1 text-[0.9375rem]"><Items items={items} /></p>
    </li>
  );
}
