import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";

export const metadata: Metadata = { title: "Capstone projects" };

const PROJECTS = [
  {
    title: "A month of family meals",
    text: "Design four weeks of affordable meals for a real family, with fasting and non-fasting versions.",
    steps: [
      "Interview the family about budget, tastes, fasting, health and who cooks.",
      "Take a 24-hour recall from two members and score it with the plate checker.",
      "Plan 28 days that reach six food groups (five on fasting days), with prices from their market.",
      "Check protein, iron with vitamin C, calcium, salt and oil for one typical day each week.",
      "Let them try one week, then revise with their feedback.",
    ],
    done: "The family can use the plan without you, and you can defend each choice with a reference.",
  },
  {
    title: "Fact-check ten popular claims",
    text: "Build a small, sourced library of answers to what people around you believe about food.",
    steps: [
      "Collect ten claims from family, Telegram, TikTok or the market.",
      "For each, find the best evidence: a guideline or systematic review first.",
      "Write a verdict (true, partly true, no evidence, false), how certain it is, and your sources.",
      "Write each answer in Amharic or your first language, in under 100 words.",
      "Ask a health professional to check three of them.",
    ],
    done: "Someone with no training can read your answers, and someone with training can check them.",
  },
  {
    title: "A small community survey",
    text: "Measure dietary diversity in 20 adults and turn the result into one practical recommendation.",
    steps: [
      "Write one clear question, such as how many food groups people here ate yesterday.",
      "Explain the purpose, ask permission, and collect no names.",
      "Record food groups, fasting status and one possible explanation, such as price.",
      "Summarise with simple counts and percentages. State what 20 people can't tell you.",
      "Share a one-page result with those who took part.",
    ],
    done: "Your page states the question, method, result, limits and one realistic recommendation.",
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <PageHead title="Capstone projects">
        <p>Three ways to prove what you know. Pick one, give it about three weeks, and finish it.</p>
      </PageHead>
      {PROJECTS.map((p) => (
        <section key={p.title} className="border-t py-10 text-lg">
          <h2 className="text-3xl">{p.title}</h2>
          <p className="mt-3">{p.text}</p>
          <ol className="mt-5 grid list-decimal gap-2 pl-6">{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <p className="mt-5"><strong>You are finished when:</strong> {p.done}</p>
        </section>
      ))}
    </div>
  );
}
