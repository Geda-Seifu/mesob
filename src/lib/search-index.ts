import { LESSONS } from "@/content";
import { DISEASES } from "@/content/diseases";
import { COUNTRIES } from "@/content/countries";
import { CONDITIONS } from "@/content/facts";
import { RECIPES } from "@/content/recipes";
import { DORM, GOALS } from "@/content/weight";
import { CUISINES, DIETS, WORTH } from "@/content/world";
import { FOODS, WORLD_FOODS } from "@/lib/foods";

const plain = (s: string) => s.replaceAll("**", "");

const LESSON_ENTRIES = LESSONS.flatMap(({ lesson: l }) => [
  { href: `/learn/${l.slug}`, title: l.title, am: l.am, section: l.title, text: `${l.summary} ${plain(l.model.join(" "))}` },
  ...l.concepts.map((c) => ({ href: `/learn/${l.slug}`, title: l.title, am: "", section: c.title, text: plain(c.text) })),
  ...l.faq.map((c) => ({ href: `/learn/${l.slug}`, title: l.title, am: "", section: c.q, text: plain(c.a) })),
  ...l.expert.map((c) => ({ href: `/learn/${l.slug}`, title: l.title, am: "", section: c.title, text: plain(c.text) })),
  ...l.ethiopia.map((c) => ({ href: `/learn/${l.slug}`, title: l.title, am: "", section: `Ethiopian table: ${plain(c.text).split(/[.,:]/)[0].slice(0, 60)}`, text: plain(c.text) })),
]);

const GUIDE_ENTRIES = [
  ...Object.entries(GOALS).flatMap(([goal, g]) => [
    { href: `/weight/${goal}`, title: g.title, am: g.am, section: g.title, text: `${g.lead} ${plain(g.rules.map((r) => r.text).join(" "))}` },
    ...g.combos.map((c) => ({ href: `/weight/${goal}#combos`, title: g.title, am: "", section: c.name, text: c.why ?? "" })),
    ...g.faq.map((f) => ({ href: `/weight/${goal}#faq`, title: g.title, am: "", section: f.q, text: plain(f.a) })),
  ]),
  { href: "/weight/portions", title: "Portions without a scale", am: "መጠን", section: "Portions without a scale", text: "Palm, fist, cupped hand and thumb. Cups, spoons and what they weigh." },
  { href: "/weight/dorm", title: "Student and dorm food", am: "የተማሪ ምግብ", section: "Student and dorm food", text: DORM.shop.map((x) => x.list).join(", ") },
  ...DORM.faq.map((f) => ({ href: "/weight/dorm#faq", title: "Student and dorm food", am: "", section: f.q, text: plain(f.a) })),
];

const FACT_ENTRIES = CONDITIONS.flatMap((c) => [
  { href: `/facts/${c.slug}`, title: `${c.title}: facts`, am: c.am, section: `${c.title}: facts`, text: `${c.define.text} ${plain(c.ethiopia.map((x) => x.text).join(" "))}` },
  ...c.open.map((o) => ({ href: `/facts/${c.slug}#open`, title: `${c.title}: facts`, am: "", section: o.q, text: o.why })),
]);

const DISEASE_ENTRIES = DISEASES.map((d) => ({ href: `/diseases#${d.id}`, title: "Diseases", am: d.am ?? "", section: d.name, text: `${d.what}. ${d.cause}` }));

const RECIPE_ENTRIES = RECIPES.map((r) => ({ href: `/recipes/${r.slug}`, title: "Recipes", am: r.am ?? "", section: r.name, text: `${r.line}. ${r.tip}` }));

const WORLD_ENTRIES = [
  ...DIETS.map((d) => ({ href: `/world/${d.slug}`, title: "World table", am: "", section: `${d.name} diet`, text: `${d.line}. ${d.found.map((f) => f.text).join(" ")}` })),
  ...COUNTRIES.map((c) => ({ href: `/world/country/${c.slug}`, title: "Food by country", am: "", section: `Food from ${c.name}`, text: `${c.line}. ${c.dishes.map((d) => d.name).join(", ")}` })),
  ...COUNTRIES.flatMap((c) => c.dishes.map((d) => ({ href: `/world/country/${c.slug}#${d.id}`, title: c.name, am: "", section: d.name, text: `${d.line}. ${d.lighter}` }))),
  ...WORTH.map((w) => ({ href: "/world/worth-it", title: "Is it worth the money?", am: "", section: w.name, text: w.text })),
  ...CUISINES.map((c) => ({ href: "/world/eating-out#menus", title: "Eating out", am: "", section: `${c.name}: what to order`, text: c.more })),
];

const FOOD_ENTRIES = [...FOODS, ...WORLD_FOODS].map((f) => ({
  href: `/foods#${f.id}`, title: "Food table", am: f.am, section: f.name,
  text: `${Math.round(f.per100.kcal ?? 0)} kcal and ${f.per100.protein} g protein in 100 g`,
}));

export const SEARCH_INDEX = [...LESSON_ENTRIES, ...FACT_ENTRIES, ...DISEASE_ENTRIES, ...RECIPE_ENTRIES, ...GUIDE_ENTRIES, ...WORLD_ENTRIES, ...FOOD_ENTRIES];
