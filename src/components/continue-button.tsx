"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import type { Outline } from "@/lib/outline";
import { useProgress } from "@/lib/progress";

/** Sends you to the first lesson you haven't finished. */
export function ContinueButton({ outline }: { outline: Outline }) {
  const { done } = useProgress();
  const lessons = outline.flatMap((s) => s.lessons);
  const next = lessons.find((l) => !done.includes(l.slug));
  const label = !next ? "Do a capstone project" : done.length ? `Continue: ${next.title}` : "Start lesson 1";
  return (
    <Link href={next ? `/learn/${next.slug}` : "/capstone"} className="btn min-h-12 px-5">
      {label} <ArrowRight className="size-[1.125rem] shrink-0" aria-hidden />
    </Link>
  );
}
