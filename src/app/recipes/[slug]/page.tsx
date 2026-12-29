import { TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/back-button";
import { HalalCheck } from "@/components/halal";
import { Amounts, Items } from "@/components/meals";
import { VideoPlayer } from "@/components/video-player";
import { RECIPES, SERVES } from "@/content/recipes";
import videoData from "@/content/videos.json";
import { type Item, getFood, measure } from "@/lib/foods";
import { isFasting, perServing, withVersion } from "@/lib/recipes";

const VIDEOS: Record<string, { title: string; channel: string; seconds: number; lang?: string }> = videoData;

export const dynamicParams = false;

export function generateStaticParams() {
  return RECIPES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/recipes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = RECIPES.find((x) => x.slug === slug);
  return r ? { title: r.name, description: r.line } : {};
}

const kcal = (n: number) => Math.round(n / 10) * 10;

export default async function Page({ params }: PageProps<"/recipes/[slug]">) {
  const { slug } = await params;
  const r = RECIPES.find((x) => x.slug === slug);
  if (!r) notFound();
  const usual = perServing(r.items);
  const versions = [
    { name: "Lighter", text: r.lighter.text, n: perServing(withVersion(r.items, r.lighter)) },
    { name: "Usual", text: "As written", n: usual },
    { name: "Richer", text: r.richer.text, n: perServing(withVersion(r.items, r.richer)) },
  ];
  // One person's share of the pot plus what goes beside it.
  const plate: Item[] = [...r.items.map(([id, g]): Item => [id, g / SERVES]), ...r.serve];
  const video = VIDEOS[r.video.id];

  return (
    <div className="wrap pt-6">
      <BackButton href="/recipes">Back to recipes</BackButton>
      <header className="grid items-end gap-x-16 gap-y-8 pt-6 pb-12 lg:grid-cols-2">
        <div>
          <h1 className="title-lg">{r.name}</h1>
          {r.am ? <p lang="am" className="text-leaf mt-3 text-lg">{r.am}</p> : <p className="text-leaf mt-3 text-lg">{r.from}</p>}
          <p className="text-soft mt-3 text-lg">{r.line}</p>
          <p className="text-muted mt-3">Serves {SERVES}, {r.minutes} minutes{isFasting(r) && ", fits fasting days"}</p>
          <HalalCheck ids={[...r.items, ...r.serve, ...r.lighter.set, ...r.richer.set].map(([id]) => id)} className="mt-3 block" />
        </div>
        <dl className="grid grid-cols-3 gap-y-5 sm:grid-cols-5 lg:justify-self-end lg:gap-x-8">
          {[["Energy", `${kcal(usual.kcal)}`, "kcal"], ["Protein", usual.protein.toFixed(0), "g"], ["Fat", usual.fat.toFixed(0), "g"], ["Fibre", usual.fibre.toFixed(0), "g"], ["Salt", usual.salt.toFixed(1), "g"]].map(([k, v, u]) => (
            <div key={k}><dt className="text-soft text-[0.9375rem]">{k}</dt><dd className="text-2xl font-medium tabular-nums">{v} <span className="text-muted text-base font-normal">{u}</span></dd></div>
          ))}
        </dl>
      </header>

      {r.care && (
        <p className="panel mb-12 flex gap-3 p-5"><TriangleAlert className="text-bad mt-0.5 size-5 shrink-0" strokeWidth={1.75} aria-hidden />{r.care}</p>
      )}

      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <section>
          <h2 className="title-md mb-4">Ingredients</h2>
          <ul className="border-b">
            {r.items.map(([id, g]) => {
              const f = getFood(id);
              return (
                <li key={id} className="flex justify-between gap-4 border-t py-2.5">
                  <span>{f.name}</span>
                  <span className="text-soft text-right tabular-nums">{measure(f, g)?.text ?? ""} <span className="text-muted inline-block min-w-14">{Math.round(g)} g</span></span>
                </li>
              );
            })}
          </ul>
        </section>
        <section>
          <h2 className="title-md mb-4">Method</h2>
          <ol className="border-b">
            {r.steps.map((s, i) => (
              <li key={s} className="grid grid-cols-[2rem_1fr] border-t py-3.5"><span className="text-leaf font-medium tabular-nums">{i + 1}</span>{s}</li>
            ))}
          </ol>
          <p className="bg-leaf-wash mt-6 rounded-xl p-5">{r.tip}</p>
        </section>
      </div>

      <section className="pt-20">
        <h2 className="title-md mb-4">Make it fit your goal</h2>
        <ul className="grid gap-x-12 border-b md:grid-cols-3">
          {versions.map((v) => (
            <li key={v.name} className="border-t py-5">
              <h3 className="text-lg">{v.name}</h3>
              <p className="text-leaf mt-1 tabular-nums">{kcal(v.n.kcal)} kcal, {v.n.protein.toFixed(0)} g protein, {v.n.fat.toFixed(0)} g fat</p>
              <p className="text-soft mt-1">{v.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6"><span className="font-medium">For one person, with</span> <Items items={r.serve} />: <span className="text-leaf"><Amounts items={plate} /></span></p>
        <p className="text-soft mt-2 max-w-[65ch]">One serving is a quarter of the pot. Numbers are added up from the raw ingredients, so your onions, oil and hand will change them. {!r.from && " Many berbere mixes already contain salt, which isn't counted."}</p>
      </section>

      <section className="grid gap-x-16 gap-y-6 pt-20 lg:grid-cols-[4fr_8fr]">
        <div>
          <h2 className="title-md">Watch</h2>
          <p className="text-soft mt-3">The cook&apos;s amounts differ from ours. Use the video for the technique.</p>
        </div>
        <ol><VideoPlayer id={r.video.id} title={video.title} channel={video.channel} seconds={video.seconds} amharic={video.lang === "am"} note={r.video.note} featured={false} /></ol>
      </section>
    </div>
  );
}
