import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Disclosure } from "@/components/disclosure";
import { Amounts, MealRow, ShowGrams } from "@/components/meals";
import { PageHead } from "@/components/page-head";
import { PlateChart, plateColour } from "@/components/plate-chart";
import { Cites, References, Rich } from "@/components/rich";
import { VideoPlayer } from "@/components/video-player";
import type { SourceId } from "@/content/sources";
import videoData from "@/content/videos.json";
import { ACTIVITIES, GOALS, ROUTINE } from "@/content/weight";
import { type Goal, activityKcal } from "@/lib/nutrition";

const VIDEOS: Record<string, { title: string; channel: string; seconds: number; lang?: string }> = videoData;
const isGoal = (s: string): s is Goal => s in GOALS;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(GOALS).map((goal) => ({ goal }));
}

export async function generateMetadata({ params }: PageProps<"/weight/[goal]">): Promise<Metadata> {
  const { goal } = await params;
  return isGoal(goal) ? { title: GOALS[goal].title, description: GOALS[goal].lead } : {};
}

const th = "text-muted border-b py-2.5 pr-4 font-normal first:pl-5 last:pr-5";

export default async function Page({ params }: PageProps<"/weight/[goal]">) {
  const { goal } = await params;
  if (!isGoal(goal)) notFound();
  const g = GOALS[goal];
  const extra: SourceId[] = ["usda-sr", "compendium"];
  const refs = [...new Set([...g.rules, ...g.eatMore, ...g.eatLess, g.trainingNote, ...g.stuck, ...g.faq].flatMap((c) => c.s ?? []).concat(extra))];
  const h2 = "title-md mb-6";

  return (
    <div className="wrap [&>section]:mt-20">
      <PageHead title={g.title}>
        <p lang="am" className="text-leaf mb-3">{g.am}</p>
        <p>{g.lead}</p>
      </PageHead>

      <section className="mt-0! grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <ol className="border-b">
          {g.rules.map((r, i) => (
            <li key={r.text} className="grid grid-cols-[2rem_1fr] border-t py-4 text-lg leading-normal">
              <span className="text-leaf font-medium tabular-nums">{i + 1}</span>
              <span><Rich text={r.text} /><Cites ids={r.s} order={refs} /></span>
            </li>
          ))}
        </ol>
        <div className="grid items-center gap-6 sm:grid-cols-[15rem_1fr]">
          <PlateChart parts={g.plate} className="mx-auto w-full max-w-60" />
          <div>
            <h2 className="text-lg">Your plate</h2>
            <ul className="mt-3 grid gap-3">
              {g.plate.map((p) => (
                <li key={p.name} className="grid grid-cols-[1.25rem_1fr] leading-snug">
                  <span className="mt-1 size-3 rounded-full" style={{ background: plateColour(p.name) }} aria-hidden />
                  <span><span className="font-medium">{p.name}, {p.share}%</span><span className="text-soft block">{p.examples}</span></span>
                </li>
              ))}
            </ul>
            <p className="text-soft mt-4">{g.plateNote}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-x-16 gap-y-12 md:grid-cols-2">
        {([["Eat more of", g.eatMore], ["Go easy on", g.eatLess]] as const).map(([name, list]) => (
          <div key={name}>
            <h2 className="title-md mb-4">{name}</h2>
            <ul className="border-b">
              {list.map((c) => <li key={c.text} className="text-soft border-t py-3.5 [&_strong]:text-ink"><Rich text={c.text} /><Cites ids={c.s} order={refs} /></li>)}
            </ul>
          </div>
        ))}
        <p className="md:col-span-2"><Link href="/foods" className="link text-leaf">See the energy, protein and minerals in every food</Link></p>
      </section>

      <section id="combos" className="grid gap-x-16 gap-y-6 lg:grid-cols-[4fr_8fr]">
        <div>
          <h2 className="title-md">Best combinations</h2>
          <p className="text-soft mt-3">A cup is 240 ml, level. Legumes, grains and greens are measured cooked, shiro and beso as dry flour.<Cites ids={["usda-sr"]} order={refs} /></p>
          <div className="mt-3"><ShowGrams /></div>
          <p className="mt-1 flex flex-wrap gap-x-5"><Link href="/weight/portions" className="link text-leaf">Measure without a scale</Link><Link href="/recipes" className="link text-leaf">Recipes</Link></p>
        </div>
        <ul className="border-b">{g.combos.map((c) => <MealRow key={c.name} {...c} />)}</ul>
      </section>

      <section id="menus">
        <h2 className={h2}>A day of eating</h2>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          {g.days.map((d) => (
            <div key={d.title} className="panel p-6">
              <h3 className="text-lg">{d.title}</h3>
              <p className="text-leaf mt-1"><Amounts items={d.meals.flatMap((m) => m.items)} /> in total</p>
              <p className="text-soft mt-1">{d.note}</p>
              <ul className="mt-4">{d.meals.map((m, i) => <MealRow key={i} {...m} />)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="training">
        <h2 className={h2}>Exercise</h2>
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <ul className="border-b">
              {g.training.map((t) => (
                <li key={t.name} className="border-t py-3.5">
                  <span className="font-medium">{t.name}</span>
                  <span className="block">{t.how}</span>
                  <span className="text-soft block">{t.does}</span>
                </li>
              ))}
            </ul>
            <p className="text-soft mt-5"><Rich text={g.trainingNote.text} /><Cites ids={g.trainingNote.s} order={refs} /></p>
          </div>
          <div className="panel overflow-x-auto" tabIndex={0} role="region" aria-label="Energy used in 30 minutes">
            <table className="w-full text-left tabular-nums">
              <caption className="px-5 pt-5 pb-3 text-left font-medium">Energy used in 30 minutes, in kcal<Cites ids={["compendium"]} order={refs} /></caption>
              <thead><tr>{["Activity", "60 kg", "80 kg"].map((x) => <th key={x} scope="col" className={th}>{x}</th>)}</tr></thead>
              <tbody>
                {ACTIVITIES.map((a) => (
                  <tr key={a.name} className="border-b last:border-b-0">
                    <th scope="row" className="py-2.5 pr-4 pl-5 font-medium">{a.name}</th>
                    {[60, 80].map((kg) => <td key={kg} className="text-soft py-2.5 pr-4">{Math.round(activityKcal(a.met, kg, 30) / 5) * 5}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-12">
          <h3 className="text-xl">Six moves for a small room</h3>
          <p className="text-soft mt-2">8–12 slow repetitions of each, plank for 20–40 seconds. Rest a minute. Go round three times. Stop if a joint hurts.</p>
          <ul className="mt-5 grid gap-x-12 border-b sm:grid-cols-2 lg:grid-cols-3">
            {ROUTINE.map((r) => (
              <li key={r.move} className="border-t py-4">
                <span className="font-medium">{r.move}</span> <span className="text-muted">{r.works.toLowerCase()}</span>
                <span className="text-soft block">Easier: {r.easier.toLowerCase()}</span>
                <span className="text-soft block">Harder: {r.harder.toLowerCase()}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-leaf-wash rounded-2xl p-6 sm:p-8">
        <h2 className="title-md mb-5">When it isn&apos;t working</h2>
        <ul className="grid gap-x-12 gap-y-4 md:grid-cols-2">
          {g.stuck.map((c) => <li key={c.text}><Rich text={c.text} /><Cites ids={c.s} order={refs} /></li>)}
        </ul>
      </section>

      <section id="faq" className="grid gap-x-16 gap-y-6 lg:grid-cols-[4fr_8fr]">
        <h2 className="title-md">Questions and answers</h2>
        <div className="border-b">
          {g.faq.map((f, i) => <Disclosure key={f.q} title={f.q} open={i === 0}><Rich text={f.a} /><Cites ids={f.s} order={refs} /></Disclosure>)}
        </div>
      </section>

      <section id="watch" className="grid gap-x-16 gap-y-6 lg:grid-cols-[4fr_8fr]">
        <h2 className="title-md">Watch</h2>
        <ol className="grid gap-8">
          {g.videos.map((v) => {
            const m = VIDEOS[v.id];
            return <VideoPlayer key={v.id} id={v.id} title={m.title} channel={m.channel} seconds={m.seconds} amharic={m.lang === "am"} note={v.note} featured={false} />;
          })}
        </ol>
      </section>

      <section id="references" className="max-w-[45rem]">
        <h2 className={h2}>References</h2>
        <References ids={refs} />
      </section>
    </div>
  );
}
