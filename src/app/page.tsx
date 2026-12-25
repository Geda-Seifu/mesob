import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Basket } from "@/components/basket";
import { ContinueButton } from "@/components/continue-button";
import { StageList } from "@/components/stage-list";
import { LESSONS, TOTAL_HOURS } from "@/content";
import videos from "@/content/videos.json";
import { OUTLINE } from "@/lib/outline";

export default function Home() {
  const videoCount = Object.keys(videos).length;
  return (
    <>
      <section className="field">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1fr] lg:py-14">
          <div>
            <h1 className="max-w-[13ch] text-5xl font-extrabold sm:text-6xl xl:text-7xl">Learn nutrition from your own table.</h1>
            <p className="mt-6 max-w-[48ch] text-lg sm:text-xl">
              A full course in {LESSONS.length} lessons, from how you digest injera to reading clinical research. It follows
              what universities teach, cites WHO and Ethiopian studies, and uses the food you already eat.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ContinueButton outline={OUTLINE} />
              <Link href="/plan" className="link inline-flex min-h-11 items-center font-semibold">Plan my weeks</Link>
            </div>
            <p className="text-soft mt-6">Free. No sign-in. Your progress stays in this browser.</p>
          </div>
          <Basket outline={OUTLINE} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">The course</h2>
        <p className="text-soft mt-3 max-w-[60ch] text-lg">
          Seven stages, in the order a nutrition degree builds them. About {TOTAL_HOURS} hours of study with {videoCount} videos
          already sorted.
        </p>
        <StageList outline={OUTLINE} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 pt-24 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="max-w-[16ch] text-3xl sm:text-4xl">Every lesson works the same way</h2>
        <ol className="grid gap-6 text-lg">
          {[
            ["Read", "Why it matters, a picture to hold in your head, then the key ideas with numbered references."],
            ["Apply", "What it means for injera, shiro, fasting, buna and life in Ethiopia."],
            ["Watch", "Videos in viewing order, with a note on what each is good for and where to be careful."],
            ["Do", "One task in your own kitchen, market or family."],
            ["Prove", "A short quiz with explanations and a checklist before you move on."],
          ].map(([name, text]) => (
            <li key={name} className="grid gap-1 border-t pt-5 sm:grid-cols-[8rem_1fr]">
              <strong className="text-xl">{name}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <div className="bg-raised grid gap-6 rounded-2xl p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl">What did you eat today?</h2>
            <p className="mt-3 max-w-[50ch] text-lg">
              Ethiopia&apos;s guidelines ask for four food groups in each meal and six across the day. Tick your plate and see
              which petals of the meskel flower are missing.
            </p>
          </div>
          <div className="flex flex-wrap content-center items-center gap-4 lg:justify-end">
            <Link href="/plate" className="btn">Check my plate <ArrowRight className="size-5" aria-hidden /></Link>
            <Link href="/calculators" className="btn btn-quiet">Open calculators</Link>
          </div>
        </div>
      </section>
    </>
  );
}
