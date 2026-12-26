import { clinical } from "./stage-6";
import { body } from "./stage-5";
import { foundations } from "./stage-1";
import { lifecycle } from "./stage-4";
import { nutrients } from "./stage-2";
import { practice } from "./stage-7";
import { table } from "./stage-3";
import { womenMen } from "./women-men";
import type { Lesson, Stage } from "./types";

export const STAGES: Stage[] = [foundations, nutrients, table, lifecycle, body, womenMen, clinical, practice];

export type LessonRef = { lesson: Lesson; stage: Stage; stageIndex: number; number: number };

/** Every lesson in study order, with where it sits in the course. */
export const LESSONS: LessonRef[] = STAGES.flatMap((stage, stageIndex) =>
  stage.lessons.map((lesson) => ({ lesson, stage, stageIndex, number: 0 })),
).map((ref, i) => ({ ...ref, number: i + 1 }));

export const findLesson = (slug: string) => LESSONS.findIndex((r) => r.lesson.slug === slug);

export const TOTAL_HOURS = LESSONS.reduce((sum, r) => sum + r.lesson.hours, 0);
