import type { SourceId } from "./sources";

/** A claim or explanation, with the sources that back it. `**bold**` is supported. */
export type Cited = { text: string; s?: SourceId[] };

export type Concept = Cited & { title: string };

/** A question people really ask, answered in the first sentence. */
export type Faq = { q: string; a: string; s?: SourceId[] };

export type Table = { caption: string; head: string[]; rows: string[][]; s: SourceId[] };

export type Lesson = {
  slug: string;
  title: string;
  /** Amharic name of the topic. */
  am: string;
  /** One line: what you will be able to do. */
  summary: string;
  hours: number;
  /** The whole lesson in three lines. */
  model: string[];
  /** An interactive guide shown under the short answer. */
  visual?: "cycle";
  concepts: Concept[];
  table?: Table;
  ethiopia: Cited[];
  faq: Faq[];
  /** Mechanisms, cut-offs and arguments, for readers who want to go further. */
  expert: Concept[];
  /** In viewing order. `note` says why it is here and what to watch out for. */
  videos: { id: string; note: string }[];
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
