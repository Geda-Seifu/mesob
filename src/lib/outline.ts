import { STAGES } from "@/content";

/** Titles and slugs only, so client components don't ship every lesson's text. */
let n = 0;
export const OUTLINE = STAGES.map((s) => ({
  id: s.id,
  title: s.title,
  am: s.am,
  goal: s.goal,
  lessons: s.lessons.map((l) => ({
    slug: l.slug,
    title: l.title,
    am: l.am,
    summary: l.summary,
    hours: l.hours,
    number: ++n,
  })),
}));

export type Outline = typeof OUTLINE;
