import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ContinueButton } from "@/components/continue-button";
import { CourseProgress } from "@/components/course-progress";
import { Flower } from "@/components/flower";
import { Photo } from "@/components/photo";
import { Quiz } from "@/components/quiz";
import { StageLessons } from "@/components/stage-list";
import { LESSONS, TOTAL_HOURS, findLesson } from "@/content";
import videos from "@/content/videos.json";
import { stagePhoto } from "@/lib/lesson-photos";
import { OUTLINE } from "@/lib/outline";

const STEPS = [
  ["Read", "One clear picture, then the key ideas with numbered references"],
  ["Apply", "What it means for injera, shiro, fasting and buna"],
  ["Watch", "Videos in order, with a note on what each is good for"],
  ["Do", "One task in your own kitchen, market or family"],
  ["Prove", "A short quiz and a checklist before you move on"],
];

const TOOLS = [
  ["/plate", "Plate checker", "See which food groups your meal is missing"],
  ["/calculators", "Calculators", "Estimate energy, protein, BMI and salt"],
  ["/plan", "Study plan", "Spread the lessons over weeks you can keep"],
];

export default function Home() {
  const sample = LESSONS[findLesson("wot-legumes-vegetables")].lesson.quiz.slice(0, 1);
  return (
    <>
      <section className="wrap grid items-center gap-10 pt-8 pb-4 lg:min-h-[min(calc(100dvh-4rem),54rem)] lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-8">
        <div className="enter">
          <h1 className="title-xl">Learn nutrition from the Ethiopian table</h1>
          <p className="text-soft mt-6 max-w-[34rem] text-lg leading-[1.65]">
            {LESSONS.length} lessons in the order a nutrition degree teaches them, built on WHO guidance and Ethiopian
            research, and explained with food you already eat.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ContinueButton outline={OUTLINE} />
            <Link href="/plan" className="btn btn-quiet min-h-12 px-5">Plan my weeks</Link>
          </div>
          <p className="text-muted mt-6 text-[0.9375rem]">Free, with no sign-in. Your progress stays in this browser.</p>
        </div>
        <div className="enter relative [animation-delay:60ms]">
          <Photo id="table" eager className="aspect-[4/3] w-full lg:aspect-auto lg:h-[calc(100dvh-8rem)] lg:max-h-[46rem] lg:min-h-[32rem]" />
          <Link href="/plate" className="bg-card absolute inset-x-3 bottom-3 flex items-center gap-4 rounded-xl p-3 pr-5 shadow-[var(--shadow)] sm:right-auto sm:bottom-4 sm:left-4 sm:max-w-sm">
            <Flower filled={[true, true, false, false, true, true]} className="size-16 shrink-0" />
            <span className="leading-snug">
              <span className="block font-medium">Injera, shiro, vegetables and oil make 4 of 6 food groups</span>
              <span className="text-leaf mt-1 inline-flex items-center gap-1.5 text-[0.9375rem]">Check your own plate <ArrowRight className="size-4" aria-hidden /></span>
            </span>
          </Link>
        </div>
      </section>

      <section className="wrap pt-20 lg:pt-28">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
          <div>
            <h2 className="title-lg">Seven stages, from first bite to expert practice</h2>
            <p className="text-soft mt-4 text-lg">About {TOTAL_HOURS} hours of study, with {Object.keys(videos).length} videos already sorted.</p>
          </div>
          <CourseProgress outline={OUTLINE} />
        </div>

        <ol className="mt-12 grid gap-16 lg:mt-16 lg:gap-24">
          {OUTLINE.map((stage, i) => (
            <li key={stage.id} className="grid gap-x-16 gap-y-6 lg:grid-cols-[5fr_7fr]">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <Photo id={stagePhoto(i)} className="aspect-[3/2] w-full" />
                <h3 className="title-md mt-5">{i + 1}. {stage.title}</h3>
                <p lang="am" className="text-muted mt-1">{stage.am}</p>
                <p className="text-soft mt-3 max-w-[42ch]">{stage.goal}</p>
              </div>
              <StageLessons lessons={stage.lessons} />
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid items-start gap-x-16 gap-y-10 pt-24 lg:grid-cols-[5fr_7fr] lg:pt-32">
        <div>
          <h2 className="title-lg">What you do in every lesson</h2>
          <dl className="mt-8">
            {STEPS.map(([name, text]) => (
              <div key={name} className="grid grid-cols-[4.5rem_1fr] border-t py-3.5">
                <dt className="font-medium">{name}</dt>
                <dd className="text-soft">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="panel p-5 sm:p-8">
          <h3 className="text-muted mb-5 text-[0.9375rem] font-normal">Try a question from lesson 13</h3>
          <Quiz questions={sample} id="sample" />
        </div>
      </section>

      <section className="wrap pt-24 lg:pt-32">
        <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]">
          <Photo id="platter" className="aspect-[3/2] w-full" />
          <div>
            <h2 className="title-lg">Tools for your real meals</h2>
            <ul className="mt-6 border-b">
              {TOOLS.map(([href, name, text]) => (
                <li key={href} className="border-t">
                  <Link href={href} className="row -mx-3 flex items-center gap-4 px-3 py-4">
                    <span className="flex-1">
                      <span className="block text-lg font-medium">{name}</span>
                      <span className="text-soft">{text}</span>
                    </span>
                    <ArrowRight className="text-muted size-[1.125rem]" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
