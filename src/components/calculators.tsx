"use client";

import Link from "next/link";
import { useState } from "react";

import { ACTIVITY, bmi, bmiClass, restingEnergy, saltToSodiumMg } from "@/lib/nutrition";

function NumberField({ label, value, onChange, min, max, step = 1 }: { label: string; value: string; onChange: (v: string) => void; min: number; max: number; step?: number }) {
  const n = Number(value);
  const bad = value !== "" && (!Number.isFinite(n) || n < min || n > max);
  return (
    <label className="block">
      <span className="mb-1 block font-medium">{label}</span>
      <input type="number" inputMode="decimal" className="field-input" value={value} min={min} max={max} step={step} aria-invalid={bad} onChange={(e) => onChange(e.target.value)} />
      {bad && <span className="mt-1 block text-sm text-bad">Enter a number from {min} to {max}.</span>}
    </label>
  );
}

const valid = (v: string, min: number, max: number) => {
  const n = Number(v);
  return v !== "" && Number.isFinite(n) && n >= min && n <= max ? n : null;
};

const round = (n: number, to = 10) => (Math.round(n / to) * to).toLocaleString("en");

export function Calculators() {
  const [sex, setSex] = useState<"female" | "male">("female");
  const [age, setAge] = useState("");
  const [cm, setCm] = useState("");
  const [kg, setKg] = useState("");
  const [activity, setActivity] = useState<(typeof ACTIVITY)[number]["id"]>("low");
  const [salt, setSalt] = useState("");

  const a = valid(age, 18, 100);
  const h = valid(cm, 120, 220);
  const w = valid(kg, 30, 250);
  const s = valid(salt, 0, 50);
  const factor = ACTIVITY.find((x) => x.id === activity)?.factor ?? 1.4;
  const rest = a && h && w ? restingEnergy(sex, w, h, a) : null;
  const index = h && w ? bmi(w, h) : null;

  return (
    <div className="grid gap-16">
      <section className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="title-md">Your numbers</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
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
            <label className="block sm:col-span-2">
              <span className="mb-1 block font-medium">Usual activity</span>
              <select className="field-input" value={activity} onChange={(e) => setActivity(ACTIVITY.find((x) => x.id === e.target.value)?.id ?? "low")}>
                {ACTIVITY.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
              </select>
            </label>
          </div>
          <p className="text-soft mt-4">Nothing you type is saved or sent.</p>
        </div>

        <div className="panel p-6 sm:p-8" aria-live="polite">
          <h2 className="title-md">Results</h2>
          {!index && <p className="mt-3">Fill in your height and weight to see BMI and protein. Add your age for energy.</p>}
          <dl className="mt-5 grid gap-6">
            {index && (
              <div>
                <dt className="font-medium">Body mass index</dt>
                <dd><strong className="block text-3xl leading-tight font-medium tabular-nums">{index.toFixed(1)}</strong> <span>{bmiClass(index)}</span>
                  <p className="text-soft">A screening number. It can&apos;t tell muscle from fat, or say how healthy you are.</p></dd>
              </div>
            )}
            {rest && (
              <div>
                <dt className="font-medium">Energy</dt>
                <dd><strong className="block text-3xl leading-tight font-medium tabular-nums">about {round(rest * factor, 50)} kcal a day</strong>
                  <p className="text-soft">Resting needs are about {round(rest)} kcal (Mifflin-St Jeor), times {factor} for activity. Real needs vary from person to person.</p></dd>
              </div>
            )}
            {w && index && (
              <div>
                <dt className="font-medium">Protein</dt>
                <dd><strong className="block text-3xl leading-tight font-medium tabular-nums">{a && a > 65 ? `${Math.round(w)}–${Math.round(w * 1.2)}` : `at least ${Math.round(w * 0.83)}`} g a day</strong>
                  <p className="text-soft">{a && a > 65 ? "1.0–1.2 g per kg over 65, unless you have kidney disease." : "0.83 g per kg for healthy adults. Up to 1.6 g per kg if you strength train."}</p></dd>
              </div>
            )}
          </dl>
          <p className="mt-6">Learn what these mean in <Link className="link" href="/learn/energy">Energy</Link>, <Link className="link" href="/learn/protein">Protein</Link> and <Link className="link" href="/learn/weight-management">Weight management</Link>.</p>
        </div>
      </section>

      <section className="max-w-xl">
        <h2 className="title-md">Salt to sodium</h2>
        <p className="text-soft mt-2">Weigh the salt container before and after a week, then divide by people and days.</p>
        <div className="mt-5"><NumberField label="Salt per person per day (g)" value={salt} onChange={setSalt} min={0} max={50} step={0.1} /></div>
        <p className="mt-4 text-lg font-medium" aria-live="polite">
          {s !== null && `${saltToSodiumMg(s).toLocaleString("en")} mg of sodium. ${s < 5 ? "Under the 5 g limit, before counting bread, stock cubes and snacks." : "At or over the limit of 5 g of salt (2,000 mg of sodium) a day."}`}
        </p>
      </section>
    </div>
  );
}
