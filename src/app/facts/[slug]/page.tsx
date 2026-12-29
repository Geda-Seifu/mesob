import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/back-button";
import { Cites, References, Rich } from "@/components/rich";
import { LESSONS, findLesson } from "@/content";
import { CONDITIONS } from "@/content/facts";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONDITIONS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/facts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = CONDITIONS.find((x) => x.slug === slug);
  return c ? { title: `${c.title}: facts`, description: c.define.text } : {};
}

export default async function Page({ params }: PageProps<"/facts/[slug]">) {
  const { slug } = await params;
  const c = CONDITIONS.find((x) => x.slug === slug);
  if (!c) notFound();
  const refs = [...new Set([c.define, ...c.facts, c.cutoffs, ...c.ethiopia, ...c.studied, ...c.open].flatMap((x) => x.s ?? []))];
  const split = "grid gap-x-16 gap-y-6 lg:grid-cols-[4fr_8fr]";

  return (
    <div className="wrap pt-6 [&>section]:mt-20">
      <BackButton href="/facts">Back to condition facts</BackButton>
      <header className="max-w-[60ch] pt-6">
        <h1 className="title-lg">{c.title}</h1>
        <p lang="am" className="text-leaf mt-3 text-lg">{c.am}</p>
        <p className="mt-4 text-xl leading-normal">{c.define.text}<Cites ids={c.define.s} order={refs} /></p>
        <p className="text-muted mt-3">Facts and study topics only. This page gives no advice.</p>
      </header>

      <section className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {([["In the world", c.facts], ["In Ethiopia", c.ethiopia]] as const).map(([name, list]) => (
          <div key={name}>
            <h2 className="title-md mb-4">{name}</h2>
            <ul className="border-b">
              {list.map((x) => <li key={x.text} className="text-soft [&_strong]:text-ink border-t py-3.5"><Rich text={x.text} /><Cites ids={x.s} order={refs} /></li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className={split}>
        <h2 className="title-md">Cut-off values</h2>
        <div className="panel overflow-x-auto" tabIndex={0} role="region" aria-label={c.cutoffs.caption}>
          <table className="w-full text-left tabular-nums max-sm:text-[0.9375rem]">
            <caption className="px-5 pt-5 pb-3 text-left font-medium">{c.cutoffs.caption}<Cites ids={c.cutoffs.s} order={refs} /></caption>
            <thead><tr>{c.cutoffs.head.map((h) => <th key={h} scope="col" className="text-muted border-b py-2.5 pr-4 font-normal first:pl-5">{h}</th>)}</tr></thead>
            <tbody>
              {c.cutoffs.rows.map((r) => (
                <tr key={r[0]} className="border-b last:border-b-0">
                  {r.map((x, i) => i === 0 ? <th key={i} scope="row" className="py-3 pr-3 pl-5 font-medium">{x}</th> : <td key={i} className="text-soft py-3 pr-4">{x}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={split}>
        <h2 className="title-md">What studies found</h2>
        <ul className="border-b">
          {c.studied.map((x) => (
            <li key={x.text} className="border-t py-4">
              <p className="text-lg leading-normal">{x.text}<Cites ids={x.s} order={refs} /></p>
              <p className="text-soft mt-1">{x.study}</p>
              {x.limit && <p className="text-soft">Limit: {x.limit}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section id="open" className="bg-leaf-wash rounded-2xl p-6 sm:p-8">
        <h2 className="title-md mb-6">Open questions to study</h2>
        <ol className="grid gap-x-12 gap-y-7 md:grid-cols-2">
          {c.open.map((o) => <li key={o.q}><h3 className="text-lg">{o.q}</h3><p className="mt-1.5">{o.why}<Cites ids={o.s} order={refs} /></p></li>)}
        </ol>
      </section>

      <section className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="title-md mb-4">Terms to look up</h2>
          <ol className="border-b">{c.terms.map((t, i) => <li key={t} className="grid grid-cols-[2rem_1fr] border-t py-2.5"><span className="text-leaf tabular-nums">{i + 1}</span>{t}</li>)}</ol>
        </div>
        <div>
          <h2 className="title-md mb-4">Lessons on this topic</h2>
          <ul className="border-b">{c.lessons.map((l) => <li key={l} className="border-t"><Link href={`/learn/${l}`} className="row -mx-3 block px-3 py-2.5">{LESSONS[findLesson(l)].lesson.title}</Link></li>)}</ul>
        </div>
      </section>

      <section id="references" className="max-w-[45rem]">
        <h2 className="title-md mb-6">References</h2>
        <References ids={refs} />
      </section>
    </div>
  );
}
