import { ArrowRight, TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHead } from "@/components/page-head";
import { WeightTarget } from "@/components/weight-target";

export const metadata: Metadata = { title: "Weight guide", description: "How to lose or gain weight safely with Ethiopian food: a daily target, plates, menus, training and dorm meals." };

const PATHS = [
  ["/weight/lose", "Lose weight", "ክብደት መቀነስ", "Eat a little less, keep protein, walk and stay full"],
  ["/weight/gain", "Gain weight", "ክብደት መጨመር", "Eat more often, make food denser, train for muscle"],
  ["/weight/dorm", "Student and dorm food", "የተማሪ ምግብ", "Cheap meals with no kitchen, a kettle or a hotplate"],
  ["/weight/portions", "Portions without a scale", "የምግብ መጠን", "Your hand, a cup and a spoon are enough"],
  ["/recipes", "Recipes", "የምግብ አሰራር", "15 dishes with a lighter and a richer version"],
  ["/foods", "What is in each food", "የምግብ ይዘት", "Energy, protein, fibre, minerals and vitamins"],
];

const FIRST = [
  ["Energy decides the direction", "Eat less than you use and you lose. Eat more and you gain."],
  ["Protein and training decide what changes", "They push the change towards fat when losing and muscle when gaining."],
  ["Minerals decide how you feel", "Iron, calcium and zinc are easy to miss when you eat less or eat the same thing daily."],
];

export default function Page() {
  return (
    <div className="wrap">
      <PageHead title="Lose or gain weight, with food you know">
        <p>Get a daily target, then pick your guide.</p>
      </PageHead>

      <section aria-label="Your target"><WeightTarget /></section>

      <section className="pt-20">
        <h2 className="title-md mb-6">Pick your guide</h2>
        <ul className="grid gap-x-12 border-b md:grid-cols-2">
          {PATHS.map(([href, name, am, text]) => (
            <li key={href} className="border-t">
              <Link href={href} className="row -mx-3 flex items-center gap-4 px-3 py-5">
                <span className="flex-1">
                  <span className="block text-lg font-medium">{name} <span lang="am" className="text-muted ml-1 text-base font-normal">{am}</span></span>
                  <span className="text-soft">{text}</span>
                </span>
                <ArrowRight className="text-muted size-[1.125rem] shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-20">
        <h2 className="title-md mb-6">Three things to know first</h2>
        <ol className="grid gap-8 md:grid-cols-3">
          {FIRST.map(([t, d]) => <li key={t}><h3 className="text-lg">{t}</h3><p className="text-soft mt-1.5">{d}</p></li>)}
        </ol>
      </section>

      <section className="panel mt-20 flex gap-4 p-6 sm:p-8">
        <TriangleAlert className="text-bad mt-1 size-5 shrink-0" strokeWidth={1.75} aria-hidden />
        <div className="max-w-[65ch]">
          <h2 className="text-lg">See a health professional first if</h2>
          <ul className="text-soft mt-2 grid list-disc gap-1.5 pl-5">
            <li>you are losing weight without trying</li>
            <li>you are under 18, pregnant or breastfeeding</li>
            <li>you have diabetes, kidney disease or take daily medicine</li>
            <li>you fear food, binge, vomit, use laxatives, or your periods have stopped</li>
          </ul>
          <p className="text-soft mt-3">The full science is in the lesson on <Link href="/learn/weight-management" className="link">weight management</Link>.</p>
        </div>
      </section>
    </div>
  );
}
