import type { Metadata } from "next";
import Link from "next/link";

import { PageHead } from "@/components/page-head";
import { Cites, References } from "@/components/rich";
import type { SourceId } from "@/content/sources";
import { FOODS, amount, getFood } from "@/lib/foods";

export const metadata: Metadata = { title: "Portions without a scale", description: "Use your hand, a cup and a spoon to measure Ethiopian food for losing or gaining weight." };

const REFS: SourceId[] = ["hand-portions", "usda-sr"];

const HAND = [
  ["Palm", "Meat, fish or two eggs", "1", "1–2"],
  ["Fist", "Thick shiro, misir, ful or beans", "1, instead of the palm", "1–2, with or without the palm"],
  ["Fist", "Rice, pasta, potato or kinche", "1", "2"],
  ["Quarters of a large injera", "Instead of the rice or pasta", "1–2", "3"],
  ["Fist", "Gomen, cabbage, fosolia or salad", "2", "1"],
  ["Thumb tip", "Oil or kibbeh, about a teaspoon", "1–2", "2–3"],
  ["Cupped hand", "Peanuts or seeds, as a snack", "½", "1–2"],
];

const TRICKS = [
  ["Injera", "Fold it in four before you start. Take your quarters and put the rest away."],
  ["Oil", "Pour it into a spoon, never straight from the bottle. One tablespoon is three teaspoons."],
  ["The wot pot", "Divide it. If four people eat equally from one pot, each has a quarter."],
  ["Shared plate", "Draw your own side with your eyes before eating, and stop at the line."],
];

const LISTED = ["injera", "rice", "pasta", "kinche", "lentils", "ful", "shiro", "gomen", "cabbage", "egg", "milk", "peanuts", "peanut-butter", "oil", "sugar", "avocado"];

export default function Page() {
  return (
    <div className="wrap [&>section]:mt-20">
      <PageHead title="Portions without a scale">
        <p lang="am" className="text-leaf mb-3">የምግብ መጠን</p>
        <p>Your hand is always with you, and bigger people have bigger hands. Use this for one main meal, three times a day.</p>
      </PageHead>

      <section className="panel mt-0! overflow-x-auto" tabIndex={0} role="region" aria-label="Hand portions for one meal">
        <table className="w-full min-w-[36rem] text-left">
          <caption className="px-5 pt-5 pb-3 text-left font-medium">One main meal</caption>
          <thead><tr>{["Measure", "Of what", "To lose", "To gain"].map((h) => <th key={h} scope="col" className="text-muted border-b py-2.5 pr-4 font-normal first:pl-5">{h}</th>)}</tr></thead>
          <tbody>
            {HAND.map(([m, what, lose, gain]) => (
              <tr key={what} className="border-b last:border-b-0"><th scope="row" className="py-3 pr-4 pl-5 font-medium">{m}</th><td className="text-soft py-3 pr-4">{what}</td><td className="py-3 pr-4">{lose}</td><td className="py-3 pr-5">{gain}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="text-soft mt-4 max-w-[65ch]">A starting point, not a measurement. In a study of simple shapes and liquids, finger-width estimates were within 25% of the true weight four times out of five, and household measures did worse. A fist is rougher: for rice and other loose foods it was often more than 50% too high, no better than a cup.<Cites ids={["hand-portions"]} order={REFS} /> Let your weekly weight correct it.</p>

      <section>
        <h2 className="title-md mb-6">Four habits that do the measuring</h2>
        <dl className="grid gap-x-12 border-b md:grid-cols-2">
          {TRICKS.map(([t, d]) => <div key={t} className="border-t py-4"><dt className="text-lg font-medium">{t}</dt><dd className="text-soft mt-1">{d}</dd></div>)}
        </dl>
      </section>

      <section className="grid gap-x-16 gap-y-6 lg:grid-cols-[4fr_8fr]">
        <div>
          <h2 className="title-md">What one measure weighs</h2>
          <p className="text-soft mt-3">A cup is 240 ml, level, cooked unless it says flour.<Cites ids={["usda-sr"]} order={REFS} /> A large injera is our own estimate. Weigh one of yours once, at a shop or market, and adjust.</p>
          <p className="mt-3"><Link href="/foods" className="link text-leaf">All {FOODS.length} foods</Link></p>
        </div>
        <dl className="border-b">
          {LISTED.map((id) => {
            const f = getFood(id);
            const [one, , grams] = f.unit!;
            return (
              <div key={id} className="grid grid-cols-[1fr_auto] gap-x-4 border-t py-2.5 sm:grid-cols-[1fr_9rem_9rem]">
                <dt>{one.includes("injera") ? "1 large injera" : `1 ${one} ${f.name.toLowerCase()}`.replace("  ", " ")}</dt>
                <dd className="text-soft text-right tabular-nums">{Math.round(grams)} g</dd>
                <dd className="text-leaf text-right tabular-nums max-sm:col-span-2 max-sm:text-left">{Math.round(amount(f, "kcal", grams)!)} kcal</dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className="flex flex-wrap gap-3">
        <Link href="/recipes" className="btn">Open the recipes</Link>
        <Link href="/weight" className="btn btn-quiet">Get your daily target</Link>
      </section>

      <section id="references" className="max-w-[45rem]">
        <h2 className="title-md mb-6">References</h2>
        <References ids={REFS} />
      </section>
    </div>
  );
}
