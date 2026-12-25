/**
 * Guards the course data: every citation, video and quiz answer must resolve.
 * Run with `npm run check:content`. Add `--links` to also request every URL.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { SOURCES } from "../src/content/sources.ts";
import type { Stage } from "../src/content/types.ts";
import { bmi, groupsCovered, restingEnergy } from "../src/lib/nutrition.ts";

const videos: Record<string, { title: string; seconds: number }> = JSON.parse(
  readFileSync(new URL("../src/content/videos.json", import.meta.url), "utf8"),
);
const files = await Promise.all([1, 2, 3, 4, 5, 6, 7].map((n) => import(`../src/content/stage-${n}.ts`)));
const stages: Stage[] = files.map((m) => Object.values(m)[0] as Stage);
const lessons = stages.flatMap((s) => s.lessons);

const PUBMED = "pubmed.ncbi.nlm.nih.gov";

const usedSources = new Set<string>();
const usedVideos = new Set<string>();
const slugs = new Set<string>();

for (const l of lessons) {
  assert(!slugs.has(l.slug), `duplicate slug ${l.slug}`);
  slugs.add(l.slug);
  const cited = [...l.concepts, ...l.ethiopia, ...(l.table ? [{ s: l.table.s }] : [])].flatMap((c) => c.s ?? []);
  assert(cited.length >= 3, `${l.slug}: too few citations`);
  for (const id of cited) {
    assert(id in SOURCES, `${l.slug}: unknown source ${id}`);
    usedSources.add(id);
  }
  assert(l.videos.length >= 2, `${l.slug}: needs videos`);
  for (const v of l.videos) {
    assert(videos[v.id]?.seconds > 0, `${l.slug}: unknown video ${v.id}`);
    assert(!usedVideos.has(v.id), `${l.slug}: repeated video ${v.id}`);
    usedVideos.add(v.id);
  }
  for (const q of l.quiz) {
    assert(q.options[q.answer], `${l.slug}: bad answer for "${q.q}"`);
    assert.equal(new Set(q.options).size, q.options.length, `${l.slug}: repeated option in "${q.q}"`);
  }
  if (l.table) for (const r of l.table.rows) assert.equal(r.length, l.table.head.length, `${l.slug}: uneven table`);
  for (const t of [l.why, ...l.model, ...l.concepts.map((c) => c.text), ...l.ethiopia.map((c) => c.text)])
    assert.equal(t.split("**").length % 2, 1, `${l.slug}: unclosed bold in "${t.slice(0, 40)}"`);
}
for (const id of Object.keys(videos)) assert(usedVideos.has(id), `video ${id} is listed but unused`);

// Formulas, checked against values worked out by hand.
assert.equal(bmi(60, 165).toFixed(1), "22.0");
assert.equal(restingEnergy("female", 60, 165, 25), 1345.25);
assert.equal(restingEnergy("male", 70, 175, 30), 1648.75);
assert.deepEqual(groupsCovered(new Set(["Injera", "Shiro", "Cooking oil", "Gomen"])), ["grain", "legume", "produce", "fat"]);

const unused = Object.keys(SOURCES).filter((id) => !usedSources.has(id) && !id.startsWith("cur-"));
console.log(`${lessons.length} lessons, ${usedVideos.size} videos, ${usedSources.size} sources cited. All references resolve.`);
if (unused.length) console.log(`Not cited yet: ${unused.join(", ")}`);

if (process.argv.includes("--links")) {
  const get = (url: string) =>
    fetch(url, { signal: AbortSignal.timeout(20_000), headers: { "user-agent": "Mozilla/5.0 (link check)" } }).then((r) => r.status, (e: Error) => e.name);
  const jobs = [
    ...Object.entries(SOURCES).filter(([, s]) => !s.url.includes(PUBMED)).map(([id, s]) => ({ id, url: s.url })),
    ...[...usedVideos].map((id) => ({ id: `video ${id}`, url: `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}` })),
  ];
  let bad = 0;

  // PubMed pages don't answer scripts, so ask its API for each paper's title.
  const papers = Object.entries(SOURCES).filter(([, s]) => s.url.includes(PUBMED));
  const pmid = (url: string) => url.replace(/\D/g, "");
  const summary = await fetch(
    `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${papers.map(([, s]) => pmid(s.url)).join(",")}`,
    { signal: AbortSignal.timeout(20_000) },
  ).then((r) => r.json());
  for (const [id, s] of papers) {
    const title = summary.result?.[pmid(s.url)]?.title;
    if (!title) bad++;
    console.log(`${id}: ${s.title}\n    PubMed: ${title ?? "NOT FOUND"}`);
  }

  await Promise.all(
    Array.from({ length: 10 }, async () => {
      for (let job = jobs.pop(); job; job = jobs.pop()) {
        const status = await get(job.url);
        if (status === 200) continue;
        bad++;
        console.log(`${status}  ${job.id}  ${job.url}`);
      }
    }),
  );
  console.log(bad ? `${bad} links need a look.` : "Every link answered.");
}
