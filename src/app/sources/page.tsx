import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { Disclosure } from "@/components/disclosure";
import dishPhotos from "@/content/dish-photos.json";
import photos from "@/content/photos.json";
import { READ_IN_FULL, SOURCES, type Source, type SourceId, type SourceKind } from "@/content/sources";

export const metadata: Metadata = { title: "Sources" };

const GROUPS: [SourceKind, string][] = [
  ["guideline", "Guidelines and official health advice"],
  ["study", "Peer-reviewed studies and reviews"],
  ["reference", "Surveys and reference data"],
  ["textbook", "Free university textbooks"],
  ["curriculum", "University curricula"],
];

export default function Page() {
  const all = Object.entries(SOURCES) as [SourceId, Source][];
  const studies = all.filter(([, s]) => s.kind === "study");
  const read = studies.filter(([id]) => READ_IN_FULL.has(id)).length;
  return (
    <div className="wrap [&>section]:max-w-4xl">
      <PageHead title="Sources">
        <p>All {all.length} references behind the lessons, guides, facts and diseases. On each page, the numbers in brackets lead to the exact ones used.</p>
      </PageHead>
      {GROUPS.map(([kind, name]) => (
        <section key={kind} className="mb-12">
          <h2 className="mb-4 title-md">{name}</h2>
          {kind === "study" && <p className="text-soft mb-4 max-w-[60ch]">{read} of these {studies.length} were read in full and are marked. The others were read in part or checked against their published summary, mostly because the full paper isn&apos;t free.</p>}
          <ul>
            {all.filter(([, s]) => s.kind === kind).map(([id, s]) => (
              <li key={s.url} className="border-t py-3">
                <a className="link font-medium" href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
                <span className="text-soft block">{s.org}{s.year && `, ${s.year}`}{READ_IN_FULL.has(id) && ". Read in full"}</span>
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
        <Disclosure title={`Photographs of the ${Object.keys(dishPhotos).length} dishes from other countries`}>
          <ul>
            {Object.entries(dishPhotos).map(([id, p]) => (
              <li key={id} className="border-t py-2.5">
                <a className="link" href={p.page} target="_blank" rel="noreferrer">{p.title}</a>, {p.artist}, {p.licenceUrl ? <a className="link" href={p.licenceUrl} target="_blank" rel="noreferrer">{p.licence}</a> : p.licence}
              </li>
            ))}
          </ul>
        </Disclosure>
      </section>
    </div>
  );
}
