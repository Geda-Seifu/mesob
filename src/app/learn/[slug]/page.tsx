import { TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Checklist } from "@/components/checklist";
import { CourseNav } from "@/components/course-nav";
import { Quiz } from "@/components/quiz";
import { Cites, Rich } from "@/components/rich";
import { VideoPlayer } from "@/components/video-player";
import { LESSONS, findLesson } from "@/content";
import { SOURCES, type SourceId } from "@/content/sources";
import type { Lesson } from "@/content/types";
import videoData from "@/content/videos.json";
import { OUTLINE } from "@/lib/outline";

const VIDEOS: Record<string, { title: string; channel: string; seconds: number; lang?: string }> = videoData;

export const dynamicParams = false;

export function generateStaticParams() {
  return LESSONS.map(({ lesson }) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = LESSONS[findLesson(slug)]?.lesson;
  return lesson ? { title: lesson.title, description: lesson.summary } : {};
}

/** References are numbered in the order the lesson first mentions them. */
function referenceOrder(l: Lesson): SourceId[] {
  return [...new Set([...l.concepts.flatMap((c) => c.s ?? []), ...(l.table?.s ?? []), ...l.ethiopia.flatMap((c) => c.s ?? [])])];
}

const SECTIONS = [
  ["why", "Why it matters"],
  ["picture", "The picture to hold"],
  ["ideas", "Key ideas"],
  ["ethiopia", "On the Ethiopian table"],
  ["watch", "Watch"],
  ["do", "Do it"],
  ["quiz", "Check yourself"],
  ["finish", "Finish the lesson"],
  ["references", "References"],
] as const;

export default async function LessonPage({ params }: PageProps<"/learn/[slug]">) {
  const { slug } = await params;
  const index = findLesson(slug);
  if (index < 0) notFound();
  const { lesson: l, stage, stageIndex, number } = LESSONS[index];
  const next = LESSONS[index + 1]?.lesson;
  const refs = referenceOrder(l);
  const nav = <CourseNav outline={OUTLINE} current={slug} />;
  const h2 = "mb-5 text-2xl sm:text-3xl";

  return (
    <div data-stage={stageIndex} className="mx-auto grid max-w-7xl gap-x-12 px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_12rem]">
      <aside className="hidden lg:block">
        <nav aria-label="Lessons" className="sticky top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto py-8 pr-2">{nav}</nav>
      </aside>
      <details className="mt-4 rounded-lg border px-4 lg:hidden">
        <summary className="flex min-h-11 items-center font-semibold">All lessons</summary>
        <nav aria-label="Lessons">{nav}</nav>
      </details>

      <article className="max-w-[46rem] min-w-0 pt-8 text-[1.075rem] lg:pt-12 [&>section]:mt-16">
        <header>
          <h1 className="text-4xl font-extrabold sm:text-5xl">{l.title}</h1>
          <p lang="am" className="text-dye mt-3 text-xl font-semibold">{l.am}</p>
          <p className="mt-4 text-xl">{l.summary}</p>
          <p className="text-soft mt-3">
            Lesson {number} of {LESSONS.length}, in {stage.title}. About {l.hours} hours with videos and practice.
          </p>
        </header>

        <section id="why">
          <h2 className={h2}>Why it matters</h2>
          <p>{l.why}</p>
        </section>

        <section id="picture" className="bg-dye-wash rounded-xl p-5 sm:p-7">
          <h2 className={h2}>The picture to hold</h2>
          <div className="grid gap-3">
            {l.model.map((m) => <p key={m}><Rich text={m} /></p>)}
          </div>
        </section>

        <section id="ideas">
          <h2 className={h2}>Key ideas</h2>
          <dl>
            {l.concepts.map((c) => (
              <div key={c.title} className="grid gap-x-8 gap-y-1 border-t py-5 sm:grid-cols-[11rem_1fr]">
                <dt className="font-bold">{c.title}</dt>
                <dd><Rich text={c.text} /><Cites ids={c.s} order={refs} /></dd>
              </div>
            ))}
          </dl>
          {l.table && (
            <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={l.table.caption}>
              <table className="w-full min-w-[30rem] text-left text-base tabular-nums">
                <caption className="mb-3 text-left font-bold">
                  {l.table.caption}<Cites ids={l.table.s} order={refs} />
                </caption>
                <thead>
                  <tr>{l.table.head.map((h) => <th key={h} scope="col" className="border-b-2 border-ink py-2 pr-4">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {l.table.rows.map((r) => (
                    <tr key={r[0]} className="border-b">
                      {r.map((c, i) => i === 0 ? <th key={i} scope="row" className="py-2.5 pr-4 font-semibold">{c}</th> : <td key={i} className="py-2.5 pr-4">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section id="ethiopia">
          <h2 className={h2}>On the Ethiopian table</h2>
          <ul className="marker:text-dye grid list-disc gap-4 pl-5">
            {l.ethiopia.map((e) => <li key={e.text}><Rich text={e.text} /><Cites ids={e.s} order={refs} /></li>)}
          </ul>
        </section>

        {l.care && (
          <section className="flex gap-4 rounded-xl border-2 border-[var(--d6)] p-5 sm:p-6">
            <TriangleAlert className="mt-1 size-6 shrink-0 text-[var(--d6)]" aria-hidden />
            <div>
              <h2 className="text-xl">Stay safe</h2>
              <p className="mt-2">{l.care}</p>
            </div>
          </section>
        )}

        <section id="watch">
          <h2 className={h2}>Watch</h2>
          <ol>
            {l.videos.map((v, i) => {
              const m = VIDEOS[v.id];
              return <VideoPlayer key={v.id} id={v.id} title={m.title} channel={m.channel} seconds={m.seconds} amharic={m.lang === "am"} note={v.note} order={i + 1} />;
            })}
          </ol>
        </section>

        <section id="do">
          <h2 className={h2}>Do it: {l.practice.title.charAt(0).toLowerCase() + l.practice.title.slice(1)}</h2>
          <ol className="marker:text-dye grid list-decimal gap-3 pl-6 marker:font-bold">
            {l.practice.steps.map((s) => <li key={s} className="pl-1">{s}</li>)}
          </ol>
        </section>

        <section id="quiz">
          <h2 className={h2}>Check yourself</h2>
          <Quiz key={slug} questions={l.quiz} id={slug} />
        </section>

        <section id="finish">
          <h2 className={h2}>Finish the lesson</h2>
          <Checklist slug={slug} items={l.checklist} next={next ? { slug: next.slug, title: next.title } : null} />
        </section>

        <section id="references">
          <h2 className={h2}>References</h2>
          <ol className="grid list-decimal gap-2 pl-7 text-base">
            {refs.map((id, i) => {
              const s = SOURCES[id];
              return (
                <li key={id} id={`ref-${i + 1}`} className="target:bg-dye-wash rounded">
                  <a className="link" href={s.url} target="_blank" rel="noreferrer">{s.title}</a>. {s.org}{"year" in s && `, ${s.year}`}.
                </li>
              );
            })}
          </ol>
        </section>
      </article>

      <aside className="hidden xl:block">
        <nav aria-label="On this page" className="text-soft sticky top-16 py-12 text-[0.95rem]">
          <p className="text-ink mb-2 font-semibold">On this page</p>
          <ul>
            {SECTIONS.map(([id, name]) => <li key={id}><a href={`#${id}`} className="hover:text-ink block py-1">{name}</a></li>)}
          </ul>
        </nav>
      </aside>
    </div>
  );
}
