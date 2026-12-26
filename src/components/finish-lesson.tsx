"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { setDone, useProgress } from "@/lib/progress";

export function FinishLesson({ slug, next }: { slug: string; next: { slug: string; title: string } | null }) {
  const done = useProgress().done.includes(slug);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" aria-pressed={done} className={`btn min-h-12 ${done ? "btn-quiet" : ""}`} onClick={() => setDone(slug, !done)}>
        {done && <Check className="size-5" aria-hidden />}
        {done ? "Lesson done" : "Mark lesson as done"}
      </button>
      <Link href={next ? `/learn/${next.slug}` : "/course"} className="btn btn-quiet min-h-12">
        {next ? `Next: ${next.title}` : "Back to the course"} <ArrowRight className="size-[1.125rem] shrink-0" aria-hidden />
      </Link>
    </div>
  );
}
