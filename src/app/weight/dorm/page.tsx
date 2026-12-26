import type { Metadata } from "next";
import Link from "next/link";

import { Disclosure } from "@/components/disclosure";
import { Amounts, Items, ShowGrams } from "@/components/meals";
import { PageHead } from "@/components/page-head";
import { Cites, References, Rich } from "@/components/rich";
import { DORM } from "@/content/weight";
import { FOODS } from "@/lib/foods";
import type { SourceId } from "@/content/sources";

export const metadata: Metadata = { title: "Student and dorm food", description: "Cheap meals for a dorm room: no kitchen, a kettle or a hotplate, for losing or gaining weight." };

const GOAL = { lose: "For losing", gain: "For gaining", both: "For both" };

/** How much of each food gives 20 g of protein, so prices can be compared fairly. */
const PROTEIN = ["shiro", "peanuts", "egg", "milk-powder", "beso", "tuna"].map((id) => FOODS.find((f) => f.id === id)!);

export default function Page() {
  const extra: SourceId[] = ["usda-sr"];
  const refs = [...new Set([...DORM.safety, ...DORM.faq].flatMap((c) => c.s ?? []).concat(extra))];
  return (
    <div className="wrap [&>section]:mt-20">
      <PageHead title="Student and dorm food">
        <p lang="am" className="text-leaf mb-3">የተማሪ ምግብ</p>
        <p>Start from what you have in your room. Every meal takes ten minutes or less, except the hotplate ones.</p>
      </PageHead>

      <div className="-mt-4 mb-4"><ShowGrams /></div>
      <section className="mt-0! grid items-start gap-6 lg:grid-cols-3">
        {DORM.setups.map((s) => (
          <div key={s.name} className="panel p-6">
            <h2 className="text-xl">{s.name}</h2>
            <ul className="mt-4">
              {s.meals.map((m) => (
                <li key={m.name} className="border-t py-3.5 last:pb-0">
                  <span className="text-muted block text-[0.9375rem]">{GOAL[m.goal]}</span>
                  <span className="block leading-snug font-medium">{m.name}</span>
                  <span className="text-leaf block"><Amounts items={m.items} /></span>
                  <span className="text-soft block text-[0.9375rem]"><Items items={m.items} /></span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="title-md mb-4">What to buy</h2>
          <dl className="border-b">
            {DORM.shop.map((x) => <div key={x.name} className="border-t py-3.5"><dt className="font-medium">{x.name}</dt><dd className="text-soft">{x.list}</dd></div>)}
          </dl>
        </div>
        <div>
          <h2 className="title-md mb-4">Stretch your money</h2>
          <p className="text-soft">Prices change, so compare the cost of 20 g of protein. That is this much of each:<Cites ids={["usda-sr"]} order={refs} /></p>
          <dl className="mt-4 border-b">
            {PROTEIN.map((f) => (
              <div key={f.id} className="flex justify-between gap-4 border-t py-2.5">
                <dt>{f.name}</dt>
                <dd className="text-soft tabular-nums">{f.id === "egg" ? `${Math.ceil(20 / (f.per100.protein! / 2))} eggs` : `${Math.round(2000 / f.per100.protein! / 5) * 5} g`}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="title-md mb-4">At the cafeteria</h2>
          <ul className="border-b">{DORM.cafe.map((x) => <li key={x} className="text-soft border-t py-3.5">{x}</li>)}</ul>
        </div>
        <div>
          <h2 className="title-md mb-4">Without a fridge</h2>
          <ul className="border-b">{DORM.safety.map((c) => <li key={c.text} className="text-soft border-t py-3.5"><Rich text={c.text} /><Cites ids={c.s} order={refs} /></li>)}</ul>
        </div>
      </section>

      <section id="faq" className="grid gap-x-16 gap-y-6 lg:grid-cols-[4fr_8fr]">
        <h2 className="title-md">Questions and answers</h2>
        <div className="border-b">
          {DORM.faq.map((f, i) => <Disclosure key={f.q} title={f.q} open={i === 0}><Rich text={f.a} /><Cites ids={f.s} order={refs} /></Disclosure>)}
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        <Link href="/weight/lose#training" className="btn">Exercise in a small room</Link>
        <Link href="/foods" className="btn btn-quiet">Open the food table</Link>
      </section>

      <section id="references" className="max-w-[45rem]">
        <h2 className="title-md mb-6">References</h2>
        <References ids={refs} />
      </section>
    </div>
  );
}
