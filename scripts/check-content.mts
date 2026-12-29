/**
 * Guards the course data: every citation, video and answer must resolve.
 * Run with `npm run check:content`. Add `--links` to also request every URL.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { SOURCES } from "../src/content/sources.ts";
import { PHASES } from "../src/content/cycle.ts";
import type { Stage } from "../src/content/types.ts";
import { DORM, GOALS } from "../src/content/weight.ts";
import { CONDITIONS } from "../src/content/facts.ts";
import { DISEASES, DISEASE_GROUPS } from "../src/content/diseases.ts";
import { RECIPES } from "../src/content/recipes.ts";
import { COUNTRIES, DISHES } from "../src/content/countries.ts";
import { CITY, CUISINES, DIETS, FIRST, OUT_RULES, OUT_VIDEO, SWAPS, TWINS, WORTH } from "../src/content/world.ts";
import { FOODS, INGREDIENTS, type Item, WORLD_FOODS, getFood, isPlant, measure, sumOf, totals } from "../src/lib/foods.ts";
import { isFasting, perServing, withVersion } from "../src/lib/recipes.ts";
import { activityKcal, bmi, groupsCovered, restingEnergy, weightPlan } from "../src/lib/nutrition.ts";

const videos: Record<string, { title: string; seconds: number }> = JSON.parse(
  readFileSync(new URL("../src/content/videos.json", import.meta.url), "utf8"),
);
const names = ["stage-1", "stage-2", "stage-3", "stage-4", "stage-5", "women-men", "stage-6", "stage-7"];
const files = await Promise.all(names.map((n) => import(`../src/content/${n}.ts`)));
const stages: Stage[] = files.map((m) => Object.values(m)[0] as Stage);
const lessons = stages.flatMap((s) => s.lessons);

const PUBMED = "pubmed.ncbi.nlm.nih.gov";

const usedSources = new Set<string>();
const usedVideos = new Set<string>();
const slugs = new Set<string>();
const questions = new Set<string>();

for (const l of lessons) {
  assert(!slugs.has(l.slug), `duplicate slug ${l.slug}`);
  slugs.add(l.slug);
  const cited = [...l.concepts, ...l.ethiopia, ...l.faq, ...l.expert, ...(l.table ? [{ s: l.table.s }] : [])].flatMap((c) => c.s ?? []);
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
  assert(l.model.length >= 2 && l.model.length <= 4, `${l.slug}: the short answer is two to four lines`);
  assert(l.faq.length >= 4 && l.expert.length >= 3, `${l.slug}: needs more questions or depth`);
  // Short on purpose: an answer that needs more than 60 words belongs in two.
  for (const t of [...l.faq.map((f) => f.a), ...l.expert.map((c) => c.text), ...l.concepts.map((c) => c.text)])
    assert(t.split(" ").length <= 60, `${l.slug}: too long: "${t.slice(0, 50)}"`);
  for (const f of l.faq) {
    assert(f.q.endsWith("?"), `${l.slug}: not a question: "${f.q}"`);
    assert(!questions.has(f.q), `repeated question "${f.q}"`);
    questions.add(f.q);
  }
  if (l.table) for (const r of l.table.rows) assert.equal(r.length, l.table.head.length, `${l.slug}: uneven table`);
  for (const t of [...l.model, ...l.faq.map((f) => f.a), ...l.expert.map((c) => c.text), ...l.concepts.map((c) => c.text), ...l.ethiopia.map((c) => c.text)])
    assert.equal(t.split("**").length % 2, 1, `${l.slug}: unclosed bold in "${t.slice(0, 40)}"`);
}
// The weight guide: sources, menus that add up, and fasting days without animal food.
const byId = new Map([...FOODS, ...WORLD_FOODS].map((f) => [f.id, f]));
assert.equal(byId.size, FOODS.length + WORLD_FOODS.length, "repeated food id");
const checkFaq = (where: string, faq: { q: string; a: string }[]) => {
  for (const f of faq) {
    assert(f.q.endsWith("?") && !questions.has(f.q), `${where}: repeated or not a question: "${f.q}"`);
    assert(f.a.split(" ").length <= 60, `${where}: too long: "${f.q}"`);
    questions.add(f.q);
  }
};
const checkCited = (where: string, list: { s?: string[] }[]) => {
  for (const id of list.flatMap((c) => c.s ?? [])) {
    assert(id in SOURCES, `${where}: unknown source ${id}`);
    usedSources.add(id);
  }
};
const RANGE = { lose: [1400, 1800, 65], gain: [2600, 3100, 100] } as const;
for (const [goal, g] of Object.entries(GOALS) as [keyof typeof RANGE, (typeof GOALS)["lose"]][]) {
  checkCited(goal, [...g.rules, ...g.eatMore, ...g.eatLess, ...g.stuck, ...g.faq, g.trainingNote]);
  checkFaq(goal, g.faq);
  assert.equal(g.plate.reduce((n, p) => n + p.share, 0), 100, `${goal}: the plate must add up to 100`);
  for (const v of g.videos) {
    assert(videos[v.id]?.seconds > 0 && !usedVideos.has(v.id), `${goal}: unknown or repeated video ${v.id}`);
    usedVideos.add(v.id);
  }
  for (const c of g.combos) totals(c.items);
  for (const d of g.days) {
    const items: Item[] = d.meals.flatMap((m) => m.items);
    const t = totals(items);
    const [min, max, protein] = RANGE[goal];
    assert(t.kcal >= min && t.kcal <= max && t.protein >= protein, `${goal}, ${d.title}: ${Math.round(t.kcal)} kcal, ${Math.round(t.protein)} g protein`);
    if (d.title.startsWith("Fasting")) for (const [id] of items) assert(isPlant(byId.get(id)!), `${goal}: ${id} on a fasting day`);
  }
}
checkCited("dorm", [...DORM.safety, ...DORM.faq]);
checkFaq("dorm", DORM.faq);
for (const m of DORM.setups.flatMap((s) => s.meals)) totals(m.items);
// Condition pages state facts. Wording that tells the reader what to do is refused.
const ADVICE = /\b(you|your|should|must|avoid|recommend\w*|try|never|always|ask|choose|limit your|consult|see a|talk to|stop taking)\b/i;
for (const c of CONDITIONS) {
  const cited = [c.define, ...c.facts, ...c.ethiopia, ...c.studied, { s: c.cutoffs.s }];
  for (const x of cited) assert(x.s?.length, `${c.slug}: a fact without a source`);
  checkCited(c.slug, [...cited, ...c.open]);
  const words = [c.define.text, ...c.facts.map((x) => x.text), ...c.ethiopia.map((x) => x.text), ...c.studied.flatMap((x) => [x.text, x.study, x.limit ?? ""]), ...c.open.flatMap((x) => [x.q, x.why])];
  for (const w of words) {
    assert(!ADVICE.test(w), `${c.slug}: reads as advice: "${w}"`);
    assert(w.split(" ").length <= 40, `${c.slug}: too long: "${w}"`);
    assert.equal(w.split("**").length % 2, 1, `${c.slug}: unclosed bold`);
  }
  for (const r of c.cutoffs.rows) assert.equal(r.length, c.cutoffs.head.length, `${c.slug}: uneven table`);
  for (const l of c.lessons) assert(slugs.has(l), `${c.slug}: unknown lesson ${l}`);
}
// Diseases: one short line each for cause and prevention, sourced, and no orders to the reader.
assert.equal(new Set(DISEASES.map((d) => d.id)).size, DISEASES.length, "repeated disease");
for (const d of DISEASES) {
  const extra = [d.rise, d.ethiopia, d.black].filter((x) => x !== undefined);
  assert(d.s.length && extra.every((x) => x.s?.length), `${d.id}: a claim without a source`);
  checkCited(d.id, [d, ...extra]);
  for (const w of [d.what, d.cause, d.prevent, ...extra.map((x) => x.text)]) {
    assert(!ADVICE.test(w), `${d.id}: reads as advice: "${w}"`);
    assert(w.split(" ").length <= 35, `${d.id}: too long: "${w}"`);
    assert(!w.includes("**"), `${d.id}: bold isn't shown here`);
  }
  assert(d.what.split(" ").length <= 12 && !d.what.endsWith("."), `${d.id}: the row line is up to twelve words, without a period`);
}
// Cited from the page itself rather than the content file.
for (const id of ["usda-sr", "compendium", "fda-dv", "hand-portions"]) usedSources.add(id);

// A cup or spoon that is shown must be close to the grams that are counted.
const checkMeasures = (where: string, items: Item[]) => {
  for (const [id, g] of items) {
    const m = measure(getFood(id), g);
    assert(!m || Math.abs(m.grams - g) / g <= 0.2, `${where}: ${g} g of ${id} is shown as ${m?.text}, which is ${Math.round(m?.grams ?? 0)} g`);
  }
};
for (const [goal, g] of Object.entries(GOALS)) for (const m of [...g.combos, ...g.days.flatMap((d) => d.meals)]) checkMeasures(`${goal}, ${m.name}`, m.items);
for (const m of DORM.setups.flatMap((s) => s.meals)) checkMeasures(`dorm, ${m.name}`, m.items);

assert.equal(new Set(RECIPES.map((r) => r.slug)).size, RECIPES.length, "repeated recipe");
for (const r of RECIPES) {
  checkMeasures(r.slug, r.items);
  checkMeasures(r.slug, r.serve);
  assert(r.steps.length >= 3 && r.steps.length <= 5, `${r.slug}: three to five steps`);
  const [light, usual, rich] = [withVersion(r.items, r.lighter), r.items, withVersion(r.items, r.richer)].map(perServing);
  assert(light.kcal < usual.kcal * 0.95 && rich.kcal > usual.kcal * 1.1, `${r.slug}: versions too alike (${[light, usual, rich].map((x) => Math.round(x.kcal)).join(", ")})`);
  assert(usual.salt <= 1.7, `${r.slug}: ${usual.salt.toFixed(1)} g salt in a serving`);
  assert(videos[r.video.id]?.seconds > 0 && !usedVideos.has(r.video.id), `${r.slug}: unknown or repeated video`);
  usedVideos.add(r.video.id);
  if (process.argv.includes("--recipes")) console.log(r.slug.padEnd(12), [light, usual, rich].map((x) => `${Math.round(x.kcal)}/${Math.round(x.protein)}g`).join("  "), `fat ${usual.fat.toFixed(0)} salt ${usual.salt.toFixed(1)}`, isFasting(r) ? "fasting" : "");
}

// The world table: every claim sourced, sample days near 2,000 kcal, and no animal or banned food where a diet excludes it.
const BANNED: Record<string, (id: string) => boolean> = {
  vegan: (id) => !isPlant(getFood(id)),
  vegetarian: (id) => /salmon|shrimp|steak|ribeye|lamb|chicken|turkey|beef|fish|tuna|sardines|bacon|burger/.test(id),
  "gluten-free": (id) => /bread|pita|pasta|couscous|kolo|beso|kinche|noodles|oats|miso|soy-sauce|pizza|burger|croissant/.test(id),
  paleo: (id) => ["grain", "legume"].includes(getFood(id).group) && id !== "sweet-potato" || /milk|yoghurt|ergo|ayib|cheddar|feta|mozzarella|parmesan|whey|butter|cream/.test(id),
  carnivore: (id) => isPlant(getFood(id)),
};
const short = (where: string, t: string, max: number) => {
  assert(t.split(" ").length <= max, `${where}: too long: "${t}"`);
  assert.equal(t.split("**").length % 2, 1, `${where}: unclosed bold`);
};
assert.equal(new Set(DIETS.map((d) => d.slug)).size, DIETS.length, "repeated diet");
for (const d of DIETS) {
  assert(!["worth-it", "eating-out"].includes(d.slug), `${d.slug} is a page of its own`);
  for (const f of d.found) assert(f.s.length, `${d.slug}: a finding without a source`);
  checkCited(d.slug, [...d.found, ...d.watch, d.home]);
  for (const t of [d.best, d.weak]) short(d.slug, t, 12);
  for (const t of [...d.found.flatMap((f) => [f.text, f.study, f.limit ?? ""]), ...d.watch.map((w) => w.text), d.home.text]) short(d.slug, t, 45);
  const items = d.day.meals.flatMap((m) => m.items);
  const kcal = totals(items).kcal;
  if (process.argv.includes("--recipes")) console.log(d.slug.padEnd(22), Math.round(kcal), "kcal", ...(["protein", "carbs", "fibre", "calcium", "iron", "vitC", "b12", "sodium"] as const).map((n) => `${n} ${sumOf(items, n).toFixed(1)}`));
  assert(kcal >= 1800 && kcal <= 2200, `${d.slug}: the sample day has ${Math.round(kcal)} kcal`);
  for (const [id] of items) assert(!BANNED[d.slug]?.(id), `${d.slug}: ${id} doesn't belong in this diet`);
  for (const m of d.day.meals) checkMeasures(`${d.slug}, ${m.name}`, m.items);
}
// Food by country: a photo for every dish, credible portions, and lines that match the photo grid.
const dishPhotos: Record<string, unknown> = JSON.parse(readFileSync(new URL("../src/content/dish-photos.json", import.meta.url), "utf8"));
assert.equal(new Set(DISHES.map((d) => d.id)).size, DISHES.length, "repeated dish");
assert.deepEqual(Object.keys(dishPhotos).sort(), DISHES.map((d) => d.id).sort(), "dishes and dish photos don't match");
for (const c of COUNTRIES) {
  checkCited(c.slug, [c.well, c.watch]);
  assert(c.dishes.length >= 6 && c.dishes.length <= 8 && c.dishes.some((d) => d.id === c.cover), `${c.slug}: six to eight dishes, one of them the cover`);
  for (const r of c.recipes) assert(RECIPES.some((x) => x.slug === r), `${c.slug}: unknown recipe ${r}`);
  for (const t of [c.well.text, c.watch.text, c.home]) short(c.slug, t, 30);
}
// No pork and no wine or spirits anywhere food is listed.
for (const f of [...FOODS, ...WORLD_FOODS, ...INGREDIENTS]) assert(!/pork|bacon|\bham\b|\blard|wine|sake|beer|rum\b/i.test(`${f.id} ${f.name}`), `${f.id}: pork or alcohol`);
for (const d of DISHES) {
  short(d.id, d.line, 10);
  short(d.id, d.lighter, 16);
  const { kcal, sodium } = totals(d.items);
  assert(kcal <= 1050 && sodium / 400 <= 5.5, `${d.id}: ${Math.round(kcal)} kcal, ${(sodium / 400).toFixed(1)} g salt in a portion`);
  assert.equal(new Set(d.items.map(([id]) => id)).size, d.items.length, `${d.id}: an ingredient is listed twice`);
}
const keto = DIETS.find((d) => d.slug === "low-carb-keto")!.day.meals.flatMap((m) => m.items);
assert(sumOf(keto, "carbs") - sumOf(keto, "fibre") < 50, "the keto day has too much carbohydrate");
checkCited("world", [...FIRST, CITY, ...WORTH, ...OUT_RULES]);
for (const t of [...FIRST, CITY, ...WORTH, ...OUT_RULES]) short("world", t.text, 40);
for (const c of CUISINES) for (const t of [c.more, c.less, c.tip]) short(c.name, t, 25);
for (const s of SWAPS) {
  checkMeasures(s.name, [...s.from, ...s.to]);
  assert(totals(s.to).kcal < totals(s.from).kcal * 0.75, `${s.name}: the swap saves too little`);
}
for (const t of TWINS) {
  assert(byId.has(t.local) && getFood(t.world), `unknown pair ${t.world}`);
  if (process.argv.includes("--recipes")) console.log(t.world, t.local, ...t.show.map((n) => `${n} ${getFood(t.world).per100[n]} / ${getFood(t.local).per100[n]}`));
}
for (const v of [...DIETS.flatMap((d) => d.video ?? []), OUT_VIDEO]) {
  assert(videos[v.id]?.seconds > 0 && !usedVideos.has(v.id), `world: unknown or repeated video ${v.id}`);
  usedVideos.add(v.id);
}

for (const id of Object.keys(videos)) assert(usedVideos.has(id), `video ${id} is listed but unused`);

for (const id of PHASES.flatMap((p) => p.s)) assert(id in SOURCES, `cycle guide: unknown source ${id}`);
PHASES.forEach((p, i) => assert.equal(p.days[0], i ? PHASES[i - 1].days[1] + 1 : 1, `cycle guide: gap before ${p.name}`));

// Formulas, checked against values worked out by hand.
assert.equal(bmi(60, 165).toFixed(1), "22.0");
assert.equal(restingEnergy("female", 60, 165, 25), 1345.25);
assert.equal(restingEnergy("male", 70, 175, 30), 1648.75);
assert.equal(Math.round(activityKcal(6, 60, 30)), 189);
// 60 kg, 165 cm: 1345.25 x 1.4 = 1883.35 to stay. The second person would drop below resting energy, so the floor holds.
assert.equal(weightPlan("lose", 60, 165, 1345.25, 1.4).kcal, 1383.35);
assert.equal(weightPlan("lose", 50, 165, 1245.25, 1.4).kcal, 1245.25);
assert.equal(Math.round(weightPlan("gain", 50, 165, 1245.25, 1.4).kcal), 2143);
assert.equal(weightPlan("lose", 120, 160, 2000, 1.4).protein[0].toFixed(1), "76.8");
assert.deepEqual(groupsCovered(new Set(["Injera", "Shiro", "Cooking oil", "Gomen"])), ["grain", "legume", "produce", "fat"]);

const unused = Object.keys(SOURCES).filter((id) => !usedSources.has(id) && !id.startsWith("cur-"));
console.log(`${lessons.length} lessons, ${RECIPES.length} recipes, ${FOODS.length} + ${WORLD_FOODS.length} foods, ${DIETS.length} diets, ${DISHES.length} dishes from ${COUNTRIES.length} countries, ${questions.size} questions, ${usedVideos.size} videos, ${DISEASES.length} diseases in ${DISEASE_GROUPS.length} groups, ${usedSources.size} sources cited. All references resolve.`);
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
