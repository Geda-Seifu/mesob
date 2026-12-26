import type { SourceId } from "./sources";
import type { Cited, Table } from "./types";

/**
 * Condition pages state what is known and what isn't. They carry no advice:
 * `npm run check:content` rejects wording that tells the reader what to do.
 */
export type Finding = {
  text: string;
  /** Design, size and place, so the reader can weigh it. */
  study: string;
  limit?: string;
  s: SourceId[];
};

export type Condition = {
  slug: string;
  title: string;
  am: string;
  define: Cited;
  facts: Cited[];
  cutoffs: Table;
  ethiopia: Cited[];
  studied: Finding[];
  /** Open questions, each with why it is still open. */
  open: { q: string; why: string; s?: SourceId[] }[];
  /** Words to look up, in the order they build on each other. */
  terms: string[];
  lessons: string[];
};

export const CONDITIONS: Condition[] = [
  {
    slug: "diabetes", title: "Diabetes", am: "የስኳር በሽታ",
    define: { text: "A chronic disease in which the pancreas makes too little insulin, or the body can't use the insulin it makes. Glucose in the blood rises.", s: ["who-diabetes"] },
    facts: [
      { text: "**830 million** people had diabetes in 2022, up from 200 million in 1990.", s: ["who-diabetes"] },
      { text: "**14%** of adults had it in 2022, up from 7% in 1990.", s: ["who-diabetes"] },
      { text: "**59%** of adults over 30 with diabetes were not taking medicine for it in 2022.", s: ["who-diabetes"] },
      { text: "**2.4 million** deaths in 2023 came from diabetes and the kidney disease it causes.", s: ["who-diabetes"] },
    ],
    cutoffs: {
      caption: "Diagnostic values of the American Diabetes Association", head: ["Test", "Prediabetes", "Diabetes"],
      rows: [["HbA1c", "5.7–6.4%", "6.5% or above"], ["Fasting glucose", "100–125 mg/dL", "126 mg/dL or above"], ["Two hours after a glucose drink", "140–199 mg/dL", "200 mg/dL or above"]],
      s: ["niddk-dx"],
    },
    ethiopia: [
      { text: "**3.2%** of adults had diabetes in the 2015 national survey, which tested 9,141 people.", s: ["et-steps"] },
      { text: "**9.1%** had raised fasting glucose by the American definition and 3.8% by the WHO definition. The same blood samples gave both figures.", s: ["et-steps"] },
      { text: "Older age, a larger waist for the hips and adding salt to food were linked with diabetes. City and rural rates were the same, at 3.2%.", s: ["et-steps"] },
    ],
    studied: [
      { text: "Teff injera had a glycemic index of 36, white wheat bread 46 and corn injera 97.", study: "Feeding experiment, 10 healthy adults with a mean age of 23, Ethiopia", limit: "Ten people is very few, and nobody had diabetes. The paper also gives two values for bread, 46 and 50.7", s: ["et-gi"] },
      { text: "Higher fibre intake lowered HbA1c by 2.0 mmol/mol, about 0.2 percentage points.", study: "Meta-analysis, 33 trials for this result", limit: "Most trials lasted 6–12 weeks, and the effect appeared only where weight was free to change", s: ["fibre-diabetes"] },
      { text: "Type 2 diabetes went into remission in 46% of people on a weight programme. Among those who lost 15 kg or more, it was 86%.", study: "DiRECT, randomised trial, 298 people, Scotland and England", limit: "Included only people diagnosed within six years, with a BMI of 27–45 and not on insulin", s: ["direct-trial"] },
      { text: "Each year of metformin use raised the odds of B12 deficiency by 13%.", study: "Long follow-up of a US prevention trial", s: ["metformin-b12"] },
    ],
    open: [
      { q: "What does teff injera do to blood glucose in people with diabetes?", why: "The Ethiopian glycemic index study tested only healthy young adults.", s: ["et-gi"] },
      { q: "How does the wot eaten with injera change the glucose response?", why: "The study measured injera, corn injera and bread as single foods. A normal meal is mixed.", s: ["et-gi"] },
      { q: "Do fibre findings hold in African diets?", why: "The review found no cohort data from outside Europe.", s: ["fibre-diabetes"] },
      { q: "How common is diabetes in Ethiopia now?", why: "The national figure used here dates from 2015.", s: ["et-steps"] },
    ],
    terms: ["Insulin", "Beta cell", "Insulin resistance", "HbA1c", "Glycemic index and load", "Remission", "Ketoacidosis"],
    lessons: ["carbohydrates", "metabolism", "diabetes", "drug-nutrient"],
  },
  {
    slug: "high-blood-pressure", title: "High blood pressure", am: "የደም ግፊት",
    define: { text: "Pressure in the blood vessels of 140/90 mmHg or higher, measured on two different days. The first number is the pressure when the heart beats and the second when it rests.", s: ["who-hypertension"] },
    facts: [
      { text: "**1.4 billion** adults aged 30–79 had it in 2024, one in three.", s: ["who-hypertension"] },
      { text: "**44%** of them don't know they have it. Most people have no symptoms.", s: ["who-hypertension"] },
      { text: "**23%** have it under control.", s: ["who-hypertension"] },
      { text: "Age, family history, high salt intake, excess weight, inactivity, tobacco and alcohol raise the risk.", s: ["who-hypertension"] },
    ],
    cutoffs: {
      caption: "Values used by WHO, in mmHg", head: ["Meaning", "Upper number", "Lower number"],
      rows: [["Hypertension", "140 or above", "or 90 or above"], ["Usual treatment goal", "below 140", "below 90"], ["Goal with heart disease, diabetes or kidney disease", "below 130", "below 80"], ["Very high", "180 or above", "120 or above"]],
      s: ["who-hypertension"],
    },
    ethiopia: [
      { text: "**15.8%** of adults had raised blood pressure in the 2015 national survey.", s: ["et-steps"] },
      { text: "**21.8%** was the pooled figure across 38 Ethiopian studies, from 15.4% in Tigray to 25.4% in Addis Ababa.", s: ["et-htn"] },
      { text: "**38% to 89%** of treated patients had uncontrolled pressure, depending on the guideline used to judge it. The most used one gave 51%.", s: ["et-htn-control"] },
      { text: "**3.3 g** of sodium a day was the average in Addis Ababa, equal to about 8 g of salt. The WHO limit is 2 g of sodium.", s: ["et-sodium", "who-sodium"] },
    ],
    studied: [
      { text: "The DASH diet lowered the upper number by 5.5 mmHg more than a typical US diet, and by 11.4 in people with hypertension.", study: "Randomised feeding trial, 459 adults, 8 weeks, US", limit: "All meals were provided", s: ["dash"] },
      { text: "Each 2.3 g less sodium a day lowered the upper number by 6.5 mmHg in people with hypertension and by 2.3 in people without.", study: "Dose-response meta-analysis, 85 trials", limit: "Only one trial was in Africa. Without hypertension, there was little effect below 2 g a day", s: ["sodium-dose"] },
      { text: "More potassium lowered the upper number by 3.5 mmHg overall and by 5.3 in people with hypertension.", study: "Meta-analysis, 22 trials and 11 cohorts", limit: "Most trials used tablets, and people with kidney disease were left out. Trials longer than four months showed no effect", s: ["potassium-bp"] },
      { text: "Swapping a quarter of salt for potassium chloride cut strokes by 14% and deaths by 12%.", study: "SSaSS, randomised trial, 20,995 people in 600 Chinese villages, 4.7 years", limit: "Most had already had a stroke", s: ["ssass"] },
      { text: "Khat chewers had 2.4 times the odds of hypertension.", study: "Meta-analysis, 15 studies, 14 of them Ethiopian", limit: "The authors rate the certainty as low. Results differed widely, and these designs can't prove a cause", s: ["khat-htn"] },
    ],
    open: [
      { q: "Does khat cause hypertension or only go along with it?", why: "Studies so far compare chewers and non-chewers at one moment. The reviewers call for stronger designs.", s: ["khat-htn"] },
      { q: "Where does the salt in Ethiopian food come from?", why: "The Addis Ababa study measured total sodium. Shares from bread, berbere, shiro mixes and stock cubes would show what matters most.", s: ["et-sodium"] },
      { q: "Would a DASH-style diet built on injera work as well?", why: "The original trial used US foods and supplied every meal.", s: ["dash"] },
      { q: "Would salt with added potassium work in Ethiopia?", why: "The large trial was in rural China, in older adults at high risk.", s: ["ssass"] },
    ],
    terms: ["Systolic and diastolic", "Sodium against salt", "Potassium", "DASH", "Relative and absolute risk", "Uncontrolled hypertension", "Hyperkalaemia"],
    lessons: ["heart-blood-pressure", "minerals", "coffee-alcohol-khat", "research-statistics"],
  },
  {
    slug: "anaemia", title: "Anaemia", am: "የደም ማነስ",
    define: { text: "Too few red blood cells, or too little haemoglobin in them, to carry enough oxygen. It is a sign of another problem, not a disease with one cause.", s: ["who-anaemia"] },
    facts: [
      { text: "**40%** of children aged 6–59 months are affected worldwide.", s: ["who-anaemia"] },
      { text: "**37%** of pregnant women and 30% of all women aged 15–49 are affected.", s: ["who-anaemia"] },
      { text: "Iron deficiency is the most common nutritional cause. Lack of folate, B12, vitamin A or riboflavin can also cause it.", s: ["who-anaemia"] },
      { text: "Malaria, hookworm, HIV, heavy periods, childbirth, long-term disease and inherited blood disorders are other causes.", s: ["who-anaemia"] },
    ],
    cutoffs: {
      caption: "Haemoglobin used by WHO to count anaemia in women, at sea level", head: ["Group", "Anaemia"],
      rows: [["Women 15–49, not pregnant", "below 120 g/L"], ["Pregnant women", "below 110 g/L"]],
      s: ["who-hb-women"],
    },
    ethiopia: [
      { text: "**23.6%** of women aged 15–49 had anaemia in the 2016 national survey, up from 16.6% in 2011.", s: ["et-anaemia-map"] },
      { text: "**1.5%** of the iron added to teff injera was absorbed in one test. With 10% whole wheat flour in the batter it was 5.3%.", s: ["et-tef-iron"] },
      { text: "**86–97%** of the iron in household injera batter came from soil, not from the grain.", s: ["et-tef-soil"] },
      { text: "Altitude raises normal haemoglobin, so surveys adjust the cut-off for it.", s: ["who-hb-women"] },
    ],
    studied: [
      { text: "Tea with a meal cut iron absorption by 37%. Tea an hour later cut it by 18%.", study: "Isotope trial, iron-containing porridge meal", s: ["tea-iron"] },
      { text: "Drinks rich in polyphenols cut iron absorption from bread by 60–90%. Black tea cut it by 79–94%.", study: "Isotope feeding studies", s: ["drinks-iron"] },
      { text: "Iron tablets on alternate days gave the same ferritin as daily tablets at equal total dose, with fewer stomach effects. Daily tablets got there faster.", study: "Randomised double-blind trial, 150 Swiss women, 6 months", limit: "The women had low iron stores. It wasn't a trial of treating anaemia", s: ["iron-alternate-rct"] },
      { text: "Boiled beetroot has 0.8 mg of iron in 100 g and cooked lentils 3.3 mg.", study: "US food composition data", s: ["usda-sr"] },
    ],
    open: [
      { q: "How much soil iron in teff does the body use?", why: "Soil makes up most of the iron measured, and its absorption is not well understood.", s: ["et-tef-soil"] },
      { q: "Why does a country that eats iron-rich teff still have anaemia?", why: "Low absorption, infection and blood loss are all candidates. Their shares are not settled.", s: ["et-tef-iron", "who-anaemia"] },
      { q: "Would wheat in the injera batter lower anaemia in real life?", why: "The study measured absorption in 22 women. It didn't measure haemoglobin over months.", s: ["et-tef-iron"] },
      { q: "Why did anaemia rise between 2011 and 2016?", why: "The surveys show the change and which groups had more. They can't show the cause.", s: ["et-anaemia-map"] },
    ],
    terms: ["Haemoglobin", "Ferritin", "Haem and non-haem iron", "Phytate", "Hepcidin", "Red cell size", "Anaemia of inflammation"],
    lessons: ["minerals", "undernutrition-anaemia", "teff-and-injera", "infection"],
  },
];
