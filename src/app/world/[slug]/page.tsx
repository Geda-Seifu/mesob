import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/back-button";
import { HalalCheck } from "@/components/halal";
import { Amounts, MealRow, ShowGrams } from "@/components/meals";
import { Cites, References, Rich } from "@/components/rich";
import { VideoPlayer } from "@/components/video-player";
import videoData from "@/content/videos.json";
import { DAY_NUTRIENTS, DIETS } from "@/content/world";
import { DAILY, sumOf } from "@/lib/foods";

const VIDEOS: Record<string, { title: string; channel: string; seconds: number; lang?: string }> = videoData;

export const dynamicParams = false;

export function generateStaticParams() {
  return DIETS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/world/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = DIETS.find((x) => x.slug === slug);
  return d ? { title: `${d.name} diet`, description: `${d.line}. What you eat, what studies found and a full day of food.` } : {};
}

export default async function Page({ params }: PageProps<"/world/[slug]">) {
  const { slug } = await params;
  const at = DIETS.findIndex((x) => x.slug === slug);
  const d = DIETS[at];
  if (!d) notFound();
  const refs = [...new Set([...d.found, ...d.watch, d.home].flatMap((x) => x.s ?? []).concat("usda-sr", "fda-dv"))];
  const items = d.day.meals.flatMap((m) => m.items);
  const split = "grid gap-x-16 gap-y-6 lg:grid-cols-[4fr_8fr]";
  const video = d.video && VIDEOS[d.video.id];
  const near = [DIETS[(at + DIETS.length - 1) % DIETS.length], DIETS[(at + 1) % DIETS.length]];

  return (
    <div className="wrap [&>section]:mt-20">
      <div className="pt-8"><BackButton href="/world#diets">Back to all diets</BackButton></div>
      <header className="grid items-end gap-x-16 gap-y-8 pt-8 lg:grid-cols-2">
        <div>
          <h1 className="title-lg">{d.name}</h1>
          <p className="text-soft mt-4 text-lg">{d.line}</p>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div><dt className="text-leaf text-[0.9375rem]">Best result</dt><dd className="text-lg leading-snug font-medium">{d.best}</dd></div>
          <div><dt className="text-muted text-[0.9375rem]">Weak point</dt><dd className="text-lg leading-snug font-medium">{d.weak}</dd></div>
        </dl>
      </header>

      <section className="mt-12! grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 className="title-md mb-4">How it works</h2>
          <ul className="border-b">{d.eat.map((x) => <li key={x} className="border-t py-3">{x}</li>)}</ul>
          <p className="mt-4"><span className="font-medium">Little or none:</span> <span className="text-soft">{d.less.charAt(0).toLowerCase() + d.less.slice(1)}</span></p>
        </div>
        <div className="bg-leaf-wash self-start rounded-2xl p-6 sm:p-8">
          <h2 className="text-lg">With food from an Ethiopian market</h2>
          <p className="mt-2">{d.home.text}<Cites ids={d.home.s} order={refs} /></p>
        </div>
      </section>

      <section className={split}>
        <h2 className="title-md">What studies found</h2>
        <ul className="border-b">
          {d.found.map((x) => (
            <li key={x.text} className="border-t py-4">
              <p className="text-lg leading-normal">{x.text}<Cites ids={x.s} order={refs} /></p>
              <p className="text-soft mt-1">{x.study}</p>
              {x.limit && <p className="text-soft">Limit: {x.limit}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className={split}>
        <h2 className="title-md">Good to know</h2>
        <ul className="border-b">{d.watch.map((x) => <li key={x.text} className="border-t py-3.5"><Rich text={x.text} /><Cites ids={x.s} order={refs} /></li>)}</ul>
      </section>

      <section id="day" className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]">
        <div className="panel p-6">
          <h2 className="title-md">A day of eating</h2>
          <p className="text-leaf mt-2"><Amounts items={items} /> in total</p>
          <p className="text-soft mt-1">{d.day.note}</p>
          <ul className="mt-4">{d.day.meals.map((m) => <MealRow key={m.name} {...m} />)}</ul>
          <HalalCheck ids={items.map(([id]) => id)} className="mt-2 mb-3 block border-t pt-4" />
          <ShowGrams />
        </div>
        <div>
          <h3 className="text-xl">What the day gives you</h3>
          <dl className="mt-4 border-b tabular-nums">
            {DAY_NUTRIENTS.map((n) => {
              const v = sumOf(items, n);
              const day = DAILY[n];
              return (
                <div key={n} className="flex items-baseline justify-between gap-4 border-t py-2.5">
                  <dt>{day?.name ?? "Carbohydrate"}</dt>
                  <dd className="text-right">{n === "b12" ? v.toFixed(1) : Math.round(v).toLocaleString("en")} {day?.unit ?? "g"}{day && <span className="text-muted inline-block min-w-16">{Math.round((v / day.dv) * 100)}%</span>}</dd>
                </div>
              );
            })}
          </dl>
          <p className="text-soft mt-4 text-[0.9375rem]">Percentages are of the daily value on food labels.<Cites ids={["fda-dv"]} order={refs} /> An example for about 2,000 kcal, so scale it to your own needs.<Cites ids={["usda-sr"]} order={refs} /></p>
        </div>
      </section>

      {d.video && video && (
        <section className={split}>
          <h2 className="title-md">Watch</h2>
          <ol><VideoPlayer id={d.video.id} title={video.title} channel={video.channel} seconds={video.seconds} amharic={video.lang === "am"} note={d.video.note} featured={false} /></ol>
        </section>
      )}

      <section id="references" className="max-w-[45rem]">
        <h2 className="title-md mb-6">References</h2>
        <References ids={refs} />
      </section>

      <nav aria-label="Other diets" className="mt-16 flex flex-wrap justify-between gap-3 border-t pt-6">
        {near.map((x, i) => <Link key={x.slug} href={`/world/${x.slug}`} className="link inline-flex min-h-11 items-center"><span className="sr-only">{i ? "Next: " : "Previous: "}</span>{x.name}</Link>)}
      </nav>
    </div>
  );
}
