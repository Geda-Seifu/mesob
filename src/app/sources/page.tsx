import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import photos from "@/content/photos.json";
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
    <div className="wrap [&>section]:max-w-4xl">
      <PageHead title="Sources">
        <p>All {all.length} references behind the lessons and the weight guide. On each page, the numbers in brackets lead to the exact ones used.</p>
      </PageHead>
      {GROUPS.map(([kind, name]) => (
        <section key={kind} className="mb-12">
          <h2 className="mb-4 title-md">{name}</h2>
          <ul>
            {all.filter((s) => s.kind === kind).map((s) => (
              <li key={s.url} className="border-t py-3">
                <a className="link font-medium" href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                <span className="text-soft block">{s.org}{s.year && `, ${s.year}`}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section id="photographs">
        <h2 className="title-md mb-4">Photographs</h2>
        <p className="text-soft mb-4 max-w-[60ch]">From Wikimedia Commons, resized and cropped for this site. The race photo was mirrored and has been turned back. Each keeps its own licence.</p>
        <ul>
          {Object.values(photos).map((p) => (
            <li key={p.page} className="border-t py-3">
              <a className="link font-medium" href={p.page} target="_blank" rel="noreferrer">{p.title}</a>
              <span className="text-soft block">{p.artist}, <a className="link" href={p.licenceUrl} target="_blank" rel="noreferrer">{p.licence}</a></span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
