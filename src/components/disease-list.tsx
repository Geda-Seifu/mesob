"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

type Line = { text: string; links: Link[] };
type Link = { org: string; title: string; url: string };
export type DiseaseRow = {
  id: string; name: string; am?: string; what: string; cause: string; prevent: string; links: Link[];
  contagious?: boolean; outside?: boolean; diet?: boolean; lifestyle?: boolean; inherited?: boolean;
  rise?: Line; ethiopia?: Line; black?: Line & { sex?: "women" | "men" };
};
export type DiseaseRows = { id: string; title: string; rows: DiseaseRow[] }[];

type Filter = { id: string; label: string; test: (d: DiseaseRow) => boolean; line?: "rise" | "ethiopia" | "black"; note?: string };
const FILTERS: Filter[] = [
  { id: "all", label: "All", test: () => true },
  { id: "ethiopia", label: "In Ethiopia", test: (d) => !!d.ethiopia, line: "ethiopia", note: "Common, spreading or closely watched in Ethiopia, with the newest figure we could check." },
  { id: "rise", label: "Rising this century", test: (d) => !!d.rise, line: "rise", note: "New since 2000, growing in number, or harder to treat than before." },
  { id: "black", label: "More common in Black people", test: (d) => !!d.black, line: "black", note: "Most figures come from the United States, so they may not fit Ethiopia. Genes play a part in some. Income, insurance and access to care also shape the gap." },
  { id: "contagious", label: "Contagious", test: (d) => !!d.contagious, note: "Pass from one person to another." },
  { id: "not-contagious", label: "Not contagious", test: (d) => !d.contagious, note: "Don't normally pass directly between people. Some still come from insects, animals, water or soil." },
  { id: "diet", label: "Linked to diet", test: (d) => !!d.diet },
  { id: "lifestyle", label: "Linked to lifestyle", test: (d) => !!d.lifestyle, note: "Tobacco, alcohol, inactivity, weight, sun or daily habits raise the risk. Many people get them without any of these." },
  { id: "inherited", label: "Inherited", test: (d) => !!d.inherited, note: "Genes are the cause or a large part of it." },
  { id: "outside", label: "External", test: (d) => !!d.outside, note: "Skin, hair, eyes, ears, teeth and injuries." },
  { id: "inside", label: "Internal", test: (d) => !d.outside, note: "Organs, blood, bones, brain and hormones." },
];

function Sources({ links, full }: { links: Link[]; full?: boolean }) {
  return links.map((l) => (
    <a key={l.url} href={l.url} title={l.title} target="_blank" rel="noreferrer" className="link text-muted mr-3 text-[0.9375rem]">{full ? `${l.title}, ${l.org}` : l.org}</a>
  ));
}

function Row({ d, line }: { d: DiseaseRow; line?: Filter["line"] }) {
  const facts = [["In Ethiopia", d.ethiopia], ["Rising", d.rise], ["In Black people", d.black]] as const;
  return (
    <details id={d.id} className="group/row scroll-mt-24 border-t">
      <summary className="row -mx-3 grid min-h-12 list-none grid-cols-[1fr_auto] items-baseline gap-x-6 px-3 py-2.5 md:grid-cols-[17rem_1fr_auto] [&::-webkit-details-marker]:hidden">
        <span className="col-start-1 row-start-1 font-medium">{d.name} {d.am && <span lang="am" className="text-muted ml-1 font-normal">{d.am}</span>}</span>
        <span className="text-soft leading-snug max-md:col-span-2 max-md:row-start-2">{(line && d[line]?.text) || d.what}</span>
        <Plus className="text-muted size-[1.125rem] shrink-0 self-center transition-transform group-open/row:rotate-45 max-md:col-start-2 max-md:row-start-1" strokeWidth={1.75} aria-hidden />
      </summary>
      <div className="pt-1 pb-6 md:pl-[18.5rem]">
        {line && <p className="text-soft mb-3">{d.what}</p>}
        <dl className="grid max-w-[60ch] gap-3">
          <div><dt className="text-muted text-[0.9375rem]">Cause</dt><dd>{d.cause}</dd></div>
          <div><dt className="text-muted text-[0.9375rem]">Prevention</dt><dd>{d.prevent}</dd></div>
          {facts.map(([label, f]) => f && <div key={label}><dt className="text-muted text-[0.9375rem]">{label}</dt><dd>{f.text} <Sources links={f.links} /></dd></div>)}
        </dl>
        <p className="mt-4 max-w-[60ch]"><span className="text-muted mr-2 text-[0.9375rem]">Sources</span><Sources links={d.links} full /></p>
      </div>
    </details>
  );
}

export function DiseaseList({ groups }: { groups: DiseaseRows }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [target, setTarget] = useState<{ id: string } | null>(null);

  // A link such as /diseases#malaria opens the group and the disease.
  useEffect(() => {
    const read = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      setFilter("all");
      setQuery("");
      setTarget({ id });
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  useEffect(() => {
    const el = target && document.getElementById(target.id);
    if (!el) return;
    for (let d = el.closest("details"); d; d = d.parentElement?.closest("details") ?? null) d.open = true;
    el.scrollIntoView();
  }, [target]);

  const f = FILTERS.find((x) => x.id === filter)!;
  const q = query.trim().toLowerCase();
  const found = (d: DiseaseRow) => f.test(d) && (!q || [d.name, d.am, d.what, d.cause].some((t) => t?.toLowerCase().includes(q)));
  const narrowed = filter !== "all" || !!q;
  const all = groups.flatMap((g) => g.rows);
  const shown = (filter === "black"
    ? ([["women", "Women"], ["men", "Men"], [undefined, "Women and men"]] as const).map(([sex, title]) => ({ id: `black-${sex ?? "both"}`, title, rows: all.filter((d) => found(d) && d.black?.sex === sex) }))
    : groups.map((g) => ({ ...g, rows: g.rows.filter(found) }))
  ).filter((g) => g.rows.length);
  const count = shown.reduce((n, g) => n + g.rows.length, 0);

  return (
    <div className="max-w-5xl">
      <label className="block max-w-md"><span className="mb-1 block font-medium">Find a disease or symptom</span>
        <input type="search" className="field-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="kidney, itch, ወባ" />
      </label>
      <fieldset className="mt-5 flex min-w-0 gap-2 max-sm:-mx-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:py-1 sm:flex-wrap">
        <legend className="sr-only">Show</legend>
        {FILTERS.map((x) => (
          <label key={x.id} className="choice relative shrink-0 whitespace-nowrap"><input type="radio" name="filter" className="sr-only" checked={filter === x.id} onChange={() => setFilter(x.id)} />{x.label}</label>
        ))}
      </fieldset>
      <p className="text-soft mt-5 mb-8 max-w-[60ch]" aria-live="polite">{narrowed ? `${count} of ${all.length} diseases. ` : `${all.length} diseases in ${groups.length} groups. `}{f.note}</p>

      {shown.map((g) => (
        <details key={`${narrowed}-${g.id}`} id={narrowed ? undefined : `group-${g.id}`} open={narrowed} className="group border-t last:border-b">
          <summary className="row -mx-3 flex min-h-14 list-none items-center gap-4 px-3 py-3 [&::-webkit-details-marker]:hidden">
            <h2 className="flex-1 text-lg font-medium">{g.title}</h2>
            <span className="text-muted tabular-nums">{g.rows.length}</span>
            <Plus className="text-muted size-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} aria-hidden />
          </summary>
          <div className="pb-8">{g.rows.map((d) => <Row key={d.id} d={d} line={f.line} />)}</div>
        </details>
      ))}
      {!count && <p className="text-soft border-t py-6">Nothing matches. Try a shorter word, or choose All.</p>}
    </div>
  );
}
