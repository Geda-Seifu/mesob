import type { SourceId } from "./sources";

/** A claim or explanation, with the sources that back it. `**bold**` is supported. */
export type Cited = { text: string; s?: SourceId[] };

export type Concept = Cited & { title: string };

export type Quiz = { q: string; options: string[]; answer: number; why: string };

export type Table = { caption: string; head: string[]; rows: string[][]; s: SourceId[] };

export type Lesson = {
  slug: string;
  title: string;
  /** Amharic name of the topic. */
  am: string;
  /** One line: what you will be able to do. */
  summary: string;
  hours: number;
  why: string;
  /** The picture to hold in your head. */
  model: string[];
  concepts: Concept[];
  table?: Table;
  ethiopia: Cited[];
  /** In viewing order. `note` says why it is here and what to watch out for. */
  videos: { id: string; note: string }[];
  practice: { title: string; steps: string[] };
  checklist: string[];
  quiz: Quiz[];
  /** Shown as a safety note when the topic touches medical care. */
  care?: string;
};

export type Stage = {
  id: string;
  title: string;
  am: string;
  goal: string;
  lessons: Lesson[];
};
