"use client";

import type { Outline } from "@/lib/outline";
import { useProgress } from "@/lib/progress";

/** One tick per lesson, grouped by stage. */
export function CourseProgress({ outline }: { outline: Outline }) {
  const { done } = useProgress();
  const lessons = outline.flatMap((s) => s.lessons);
  const count = lessons.filter((l) => done.includes(l.slug)).length;
  return (
    <div>
      <p className="mb-3 flex items-baseline justify-between">
        <span className="font-medium">Your progress</span>
        <span className="text-soft tabular-nums">{count} of {lessons.length} lessons</span>
      </p>
      <div className="flex gap-2" aria-hidden>
        {outline.map((s) => (
          <div key={s.id} className="flex gap-[3px]" style={{ flexGrow: s.lessons.length }}>
            {s.lessons.map((l) => (
              <span key={l.slug} className={`h-2 flex-1 rounded-[3px] transition-colors ${done.includes(l.slug) ? "bg-leaf" : "bg-ink/18"}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
