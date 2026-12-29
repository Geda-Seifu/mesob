import type { Metadata } from "next";
import Link from "next/link";

import { FoodTable } from "@/components/food-table";
import { HalalLink } from "@/components/halal";
import { PageHead } from "@/components/page-head";
import { SOURCES } from "@/content/sources";
import { FOODS, type Nutrient, WORLD_FOODS, bestFor } from "@/lib/foods";

export const metadata: Metadata = { title: "What is in each food", description: "Energy, protein, fibre, minerals and vitamins in Ethiopian, everyday and imported foods, per portion or 100 g." };

const JOBS: [Nutrient, string, string][] = [
  ["iron", "Iron", "Carries oxygen. Low iron means tiredness. Add lemon or tomato, and keep coffee an hour away."],
  ["calcium", "Calcium", "Bones, muscles and nerves. Easy to miss on long fasts."],
  ["zinc", "Zinc", "Healing, immunity and appetite."],
  ["magnesium", "Magnesium", "Muscles, nerves and energy use."],
  ["potassium", "Potassium", "Balances salt and helps blood pressure."],
  ["folate", "Folate", "Makes blood and new cells. Vital before and in early pregnancy."],
];

const short = (s: string) => s.replace(/ \(.*\)|, .*/, "").toLowerCase();

export default function Page() {
  return (
    <div className="wrap">
      <PageHead title="What is in each food">
        <p>{FOODS.length} foods from any Ethiopian market and {WORLD_FOODS.length} from the supermarket or abroad. Tap one to see all its minerals and vitamins. <HalalLink /></p>
      </PageHead>
      <FoodTable />

      <section className="pt-20">
        <h2 className="title-md">What each mineral does, and where to get it</h2>
        <p className="text-soft mt-3 mb-6 max-w-[65ch]">Ranked by a usual portion, among foods from an Ethiopian market. The body takes in less iron and zinc from plants than from meat, so soak, ferment and add vitamin C.</p>
        <dl className="grid gap-x-12 border-b md:grid-cols-2 lg:grid-cols-3">
          {JOBS.map(([n, name, job]) => (
            <div key={n} className="border-t py-5">
              <dt className="text-lg font-medium">{name}</dt>
              <dd className="text-soft mt-1">{job}</dd>
              <dd className="mt-2">Best: {bestFor(n, 4).map((f) => short(f.name)).join(", ")}</dd>
              <dd>Fasting: {bestFor(n, 4, true).map((f) => short(f.name)).join(", ")}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5"><Link href="/learn/minerals" className="link text-leaf">Read the lesson on minerals</Link></p>
      </section>

      <section className="text-soft max-w-[65ch] pt-16">
        <h2 className="text-ink mb-3 text-lg">How to read these numbers</h2>
        <p>
          Values come from the <a className="link" href={SOURCES["usda-sr"].url} target="_blank" rel="noreferrer">US Department of Agriculture database</a>, because it is open and complete. Ethiopian soil, varieties and
          recipes differ, and iron in teff varies most. Foods are plain, so the oil and butter in a wot come on top. &ldquo;High in&rdquo; means a portion gives at least 20% of the <a className="link" href={SOURCES["fda-dv"].url} target="_blank" rel="noreferrer">daily value used on food labels</a>.
        </p>
      </section>
    </div>
  );
}
