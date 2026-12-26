import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { SOURCES, type Source, type SourceKind } from "@/content/sources";

export const metadata: Metadata = { title: "Sources" };

const GROUPS: [SourceKind, string][] = [
  ["guideline", "Guidelines and official health advice"],
  ["study", "Peer-reviewed studies and reviews"],
  ["reference", "Surveys and reference data"],
  ["textbook", "Free university textbooks"],
  ["curriculum", "University curricula"],
];

export default function Page() {
  const all: Source[] = Object.values(SOURCES);
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <PageHead title="Sources">
        <p>All {all.length} references behind the lessons. Inside a lesson, the numbers in brackets lead to the exact ones used.</p>
      </PageHead>
      {GROUPS.map(([kind, name]) => (
        <section key={kind} className="mb-12">
          <h2 className="mb-4 text-2xl">{name}</h2>
          <ul>
            {all.filter((s) => s.kind === kind).map((s) => (
              <li key={s.url} className="border-t py-3">
                <a className="link font-semibold" href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                <span className="text-soft block">{s.org}{s.year && `, ${s.year}`}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
