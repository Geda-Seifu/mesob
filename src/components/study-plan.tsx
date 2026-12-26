"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

import type { Outline } from "@/lib/outline";
import { exportProgress, replaceProgress, useProgress } from "@/lib/progress";

export function StudyPlan({ outline }: { outline: Outline }) {
  const progress = useProgress();
  const [pace, setPace] = useState(1);
  const [message, setMessage] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const lessons = outline.flatMap((s, stage) => s.lessons.map((l) => ({ ...l, stage })));
  const weeks = Array.from({ length: Math.ceil(lessons.length / pace) }, (_, i) => lessons.slice(i * pace, (i + 1) * pace));
  const current = weeks.findIndex((w) => w.some((l) => !progress.done.includes(l.slug)));

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "mesob-progress.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const restore = async (f: File | undefined) => {
    if (!f) return;
    try {
      const data: unknown = JSON.parse(await f.text());
      if (typeof data !== "object" || data === null || !("done" in data)) throw new Error("not a backup");
      replaceProgress(data);
      setMessage("Progress restored.");
    } catch {
      setMessage("That file isn't a Mesob backup. Choose the mesob-progress.json you saved.");
    }
    if (file.current) file.current.value = "";
  };

  return (
    <div className="max-w-4xl">
      <fieldset>
        <legend className="mb-3 font-semibold">Lessons per week</legend>
        <div className="flex flex-wrap gap-3">
          {[1, 2, 3].map((n) => (
            <label key={n} className="has-checked:bg-ink has-checked:text-ground flex min-h-11 items-center gap-2 rounded-lg border-[1.5px] px-4 has-focus-visible:outline-3">
              <input type="radio" name="pace" className="sr-only" checked={pace === n} onChange={() => setPace(n)} />
              {n} a week, {Math.ceil(lessons.length / n) + 3} weeks
            </label>
          ))}
        </div>
      </fieldset>
      <p className="text-soft mt-3">The last three weeks are for a <Link className="link" href="/capstone">capstone project</Link>.</p>

      <ol className="mt-10">
        {weeks.map((week, i) => (
          <li key={i} className={`grid gap-2 border-t py-4 sm:grid-cols-[9rem_1fr] ${i === current ? "bg-raised -mx-4 rounded-lg px-4" : ""}`}>
            <h2 className="pt-1.5 text-lg">Week {i + 1}{i === current && <span className="text-soft block text-sm font-medium">You are here</span>}</h2>
            <ul>
              {week.map((l) => (
                <li key={l.slug} data-stage={l.stage}>
                  <Link href={`/learn/${l.slug}`} className="hover:bg-dye-wash flex min-h-11 items-center gap-3 rounded-md px-2 py-1.5">
                    <span aria-hidden className="bg-dye size-3 shrink-0 rounded-full" />
                    <span className="flex-1 font-medium">{l.title}</span>
                    {progress.done.includes(l.slug) ? <Check className="text-dye size-5" aria-label="done" /> : <span className="text-soft text-sm">{l.hours} h</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <section className="mt-16">
        <h2 className="text-2xl">Move your progress</h2>
        <p className="text-soft mt-2 max-w-[60ch]">There are no accounts, so your progress lives in this browser. Save a copy to use it on another phone or computer. Restoring replaces what is here.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={download}>Save a copy</button>
          <button type="button" className="btn btn-quiet" onClick={() => file.current?.click()}>Restore from a copy</button>
          <input ref={file} type="file" accept="application/json,.json" className="hidden" aria-label="Backup file" onChange={(e) => restore(e.target.files?.[0])} />
        </div>
        <p role="status" className="mt-3 font-medium">{message}</p>
      </section>
    </div>
  );
}
