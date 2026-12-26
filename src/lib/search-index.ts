import { LESSONS } from "@/content";

const plain = (s: string) => s.replaceAll("**", "");

export const SEARCH_INDEX = LESSONS.flatMap(({ lesson: l }) => [
  { slug: l.slug, title: l.title, am: l.am, section: l.title, text: `${l.summary} ${plain(l.model.join(" "))}` },
  ...l.concepts.map((c) => ({ slug: l.slug, title: l.title, am: "", section: c.title, text: plain(c.text) })),
  ...l.faq.map((c) => ({ slug: l.slug, title: l.title, am: "", section: c.q, text: plain(c.a) })),
  ...l.expert.map((c) => ({ slug: l.slug, title: l.title, am: "", section: c.title, text: plain(c.text) })),
  ...l.ethiopia.map((c) => ({ slug: l.slug, title: l.title, am: "", section: `Ethiopian table: ${plain(c.text).split(/[.,:]/)[0].slice(0, 60)}`, text: plain(c.text) })),
]);
