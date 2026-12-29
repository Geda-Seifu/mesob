import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { Cites, References } from "@/components/rich";
import { TWINS, type Verdict, WORTH } from "@/content/world";
import { DAILY, type Nutrient, getFood } from "@/lib/foods";

export const metadata: Metadata = { title: "Is it worth the money?", description: "Organic food, supplements, protein powder, juice cleanses and imported superfoods, judged by the evidence." };

const GROUPS: [Verdict, string][] = [["yes", "Worth it"], ["depends", "It depends"], ["no", "Save your money"]];
const show = (v: number | null) => (v === null ? "no data" : v < 10 ? Number(v.toFixed(1)) : Math.round(v).toLocaleString("en"));
const label = (n: Nutrient) => (n === "kcal" ? ["Energy", "kcal"] : [DAILY[n]!.name, DAILY[n]!.unit]);

export default function Page() {
  const refs = [...new Set(WORTH.flatMap((w) => w.s).concat("usda-sr"))];
  return (
    <div className="wrap [&>section]:mt-20">
      <PageHead title="Is it worth the money?">
        <p>What to buy, what to skip, and the local food that does the same job.</p>
      </PageHead>

      <section className="mt-0! grid items-start gap-x-12 gap-y-12 lg:grid-cols-3">
        {GROUPS.map(([v, name]) => (
          <div key={v}>
            <h2 className="title-md mb-4">{name}</h2>
            <ul className="border-b">
              {WORTH.filter((w) => w.verdict === v).map((w) => (
                <li key={w.name} className="border-t py-4">
                  <h3 className="text-lg">{w.name}</h3>
                  <p className="text-soft mt-1">{w.text}<Cites ids={w.s} order={refs} /></p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="pairs">
        <h2 className="title-md">The imported food and its local match</h2>
        <p className="text-soft mt-3 mb-6 max-w-[65ch]">In 100 g of each.<Cites ids={["usda-sr"]} order={refs} /> The higher figure is in green.</p>
        <ul className="grid gap-x-16 border-b md:grid-cols-2">
          {TWINS.map((t) => {
            const pair = [getFood(t.world), getFood(t.local)];
            return (
              <li key={t.world} className="border-t py-5">
                <table className="w-full table-fixed text-right tabular-nums">
                  <caption className="sr-only">{pair[0].name} and {pair[1].name}, per 100 g</caption>
                  <thead>
                    <tr>
                      <td className="w-[28%]" />
                      {pair.map((f) => <th key={f.id} scope="col" className="pb-1.5 pl-3 align-bottom leading-snug font-medium">{f.name.replace(/ \(.*\)|, (cooked|roasted|dry|low-fat|whole)$/, "")}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {t.show.map((n) => {
                      const [a, b] = pair.map((f) => f.per100[n]);
                      return (
                        <tr key={n}>
                          <th scope="row" className="text-soft py-0.5 text-left font-normal">{label(n)[0]}</th>
                          {[a, b].map((x, i) => <td key={i} className={n !== "kcal" && (x ?? 0) > ((i ? a : b) ?? 0) ? "text-leaf font-medium" : "text-soft"}>{show(x)} <span className="text-sm font-normal">{label(n)[1]}</span></td>)}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <p className="mt-2">{t.note}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="references" className="max-w-[45rem]">
        <h2 className="title-md mb-6">References</h2>
        <References ids={refs} />
      </section>
    </div>
  );
}
