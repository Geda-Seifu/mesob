"use client";

import Link from "next/link";
import { useState } from "react";

import { NumberField, round, valid } from "@/components/number-field";
import { ACTIVITY, type Goal, bmi, bmiClass, restingEnergy, weightPlan } from "@/lib/nutrition";

/** Turns a body and a goal into a daily target, or explains why it won't. */
export function WeightTarget() {
  const [goal, setGoal] = useState<Goal>("lose");
  const [sex, setSex] = useState<"female" | "male">("female");
  const [age, setAge] = useState("");
  const [cm, setCm] = useState("");
  const [kg, setKg] = useState("");
  const [activity, setActivity] = useState<(typeof ACTIVITY)[number]["id"]>("low");
  const [care, setCare] = useState(false);

  const a = valid(age, 18, 100);
  const h = valid(cm, 120, 220);
  const w = valid(kg, 30, 250);
  const index = h && w ? bmi(w, h) : null;
  const factor = ACTIVITY.find((x) => x.id === activity)?.factor ?? 1.4;
  const plan = a && h && w ? weightPlan(goal, w, h, restingEnergy(sex, w, h, a), factor) : null;

  let stop: string | null = null;
  if (care) stop = "A general target isn’t safe for you. Ask your doctor, midwife or a dietitian for one made for you.";
  else if (index && goal === "lose" && index < 18.5) stop = "Your weight is already below the healthy range, so we don’t give a target to lose. If losing still feels urgent, please talk to a health professional.";

  let note = "";
  if (index && goal === "lose" && index < 25) note = "You are already in the healthy range. Strength training may change your shape more than losing weight.";
  if (index && goal === "gain" && index >= 25) note = "You are above the healthy range. Train for muscle at your usual intake instead of adding energy.";

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      <div className="grid content-start gap-5">
        <fieldset className="flex flex-wrap gap-2">
          <legend className="mb-2 font-medium">I want to</legend>
          {(["lose", "gain"] as const).map((g) => (
            <label key={g} className="choice"><input type="radio" name="goal" className="sr-only" checked={goal === g} onChange={() => setGoal(g)} />{g === "lose" ? "Lose weight" : "Gain weight"}</label>
          ))}
        </fieldset>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block font-medium">Sex used in the equation</span>
            <select className="field-input" value={sex} onChange={(e) => setSex(e.target.value === "male" ? "male" : "female")}>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </label>
          <NumberField label="Age (years)" value={age} onChange={setAge} min={18} max={100} />
          <NumberField label="Height (cm)" value={cm} onChange={setCm} min={120} max={220} />
          <NumberField label="Weight (kg)" value={kg} onChange={setKg} min={30} max={250} step={0.1} />
        </div>
        <label className="block">
          <span className="mb-1 block font-medium">Usual day</span>
          <select className="field-input" value={activity} onChange={(e) => setActivity(e.target.value as typeof activity)}>
            {ACTIVITY.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" className="mt-1 size-5 shrink-0" checked={care} onChange={(e) => setCare(e.target.checked)} />
          <span>I am pregnant or breastfeeding, have diabetes, kidney disease or an eating disorder, or take medicine every day</span>
        </label>
      </div>

      <div className="panel self-start p-6 sm:p-8" aria-live="polite">
        {stop ? (
          <p className="text-lg leading-normal">{stop}</p>
        ) : plan && index ? (
          <>
            <p className="text-soft">Your starting target</p>
            <p className="mt-1 text-4xl font-medium tabular-nums">{round(plan.kcal, 50)} kcal <span className="text-soft text-lg font-normal">a day</span></p>
            <dl className="mt-6 border-b">
              {[
                ["Protein", `${round(plan.protein[0], 5)}–${round(plan.protein[1], 5)} g a day`],
                ["To stay the same", `about ${round(plan.maintain, 50)} kcal`],
                ["BMI", `${index.toFixed(1)}, ${bmiClass(index).toLowerCase()}`],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-wrap justify-between gap-x-4 border-t py-3"><dt className="text-soft">{k}</dt><dd className="tabular-nums">{v}</dd></div>
              ))}
            </dl>
            {note && <p className="mt-4">{note}</p>}
            <p className="text-soft mt-4">An estimate that can be off by 10% or more. Follow it for three weeks, then let the scale correct it.</p>
            <Link href={`/weight/${goal}`} className="btn mt-5">{goal === "lose" ? "How to lose" : "How to gain"}</Link>
          </>
        ) : (
          <p className="text-soft text-lg">Fill in your age, height and weight to see a daily target. For adults of 18 and over. Nothing leaves your browser.</p>
        )}
      </div>
    </div>
  );
}
