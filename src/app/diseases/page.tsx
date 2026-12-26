import type { Metadata } from "next";

import { DiseaseList, type DiseaseRows } from "@/components/disease-list";
import { PageHead } from "@/components/page-head";
import { DISEASES, DISEASE_GROUPS } from "@/content/diseases";
import { SOURCES, type SourceId } from "@/content/sources";

export const metadata: Metadata = {
  title: "Diseases",
  description: `${DISEASES.length} diseases with their cause and prevention: common in Ethiopia, rising this century, contagious or not, inside the body or on the skin.`,
};

const links = (ids: SourceId[] = []) => ids.map((id) => ({ org: SOURCES[id].org, title: SOURCES[id].title, url: SOURCES[id].url }));

export default function Page() {
  const groups: DiseaseRows = DISEASE_GROUPS.map((g) => ({
    id: g.id, title: g.title,
    rows: g.diseases.map(({ s, rise, ethiopia, black, ...d }) => ({
      ...d,
      links: links(s),
      rise: rise && { text: rise.text, links: links(rise.s) },
      ethiopia: ethiopia && { text: ethiopia.text, links: links(ethiopia.s) },
      black: black && { text: black.text, sex: black.sex, links: links(black.s) },
    })),
  }));
  return (
    <div className="wrap">
      <PageHead title="Diseases, causes and prevention">
        <p>Open a disease for its cause and how it is prevented. These are facts, not a diagnosis.</p>
      </PageHead>
      <DiseaseList groups={groups} />
    </div>
  );
}
