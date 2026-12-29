import type { Item, Nutrient } from "../lib/foods.ts";
import type { SourceId } from "./sources.ts";
import type { Cited } from "./types.ts";

type Finding = { text: string; study: string; limit?: string; s: SourceId[] };
export type Meal = { name: string; items: Item[] };

export type Diet = {
  slug: string;
  name: string;
  line: string;
  /** Best result and weakest point, for the comparison. A dozen words at most. */
  best: string;
  weak: string;
  eat: string[];
  less: string;
  found: Finding[];
  watch: Cited[];
  /** How it looks with food from an Ethiopian market. */
  home: Cited;
  day: { note: string; meals: Meal[] };
  video?: { id: string; note: string };
};

/** What to change first when money is no longer the limit. */
export const FIRST: Cited[] = [
  { text: "**More kinds of plants.** Vegetables, fruit, legumes, whole grains and nuts. The best tested diets below all share them.", s: ["who-diet", "predimed"] },
  { text: "**Fish in place of some red meat.** Over 18 years, fish eaters in a UK study had 13% less heart disease than meat eaters.", s: ["epic-heart"] },
  { text: "**Liquid oil in place of butter and kibbeh.** Swapping saturated fat for plant oils lowers LDL, the cholesterol that blocks arteries.", s: ["satfat-review", "ldl-causal"] },
  { text: "**Watch what money adds.** Daily meat, sweet drinks and restaurant portions arrive with a bigger budget too.", s: ["restaurant-energy", "et-overweight"] },
  { text: "**Pick a diet you like.** After a year, the famous ones end up close together.", s: ["diets-14"] },
];

export const CITY: Cited = {
  text: "Among urban Ethiopian women who weren't underweight, **24%** had overweight or obesity in 2005 and **33%** in 2016. The odds were higher in richer communities.",
  s: ["et-overweight"],
};

export const DIETS: Diet[] = [
  {
    slug: "mediterranean", name: "Mediterranean", line: "Plants, olive oil and fish, the way Greece, southern Italy and Spain used to eat",
    best: "Fewer strokes in a large trial", weak: "Little or no effect on deaths",
    eat: ["Olive oil as the main fat", "Vegetables, fruit, legumes and whole grains every day", "A handful of nuts most days", "Fish or seafood about twice a week", "Yoghurt and cheese in small amounts"],
    less: "Red and processed meat, sweets, butter",
    found: [
      { text: "Strokes fell from 24 to 14 per 1,000 people when olive oil or nuts were added.", study: "Cochrane review, from one large Spanish trial in adults at high risk", limit: "Little or no effect on deaths.", s: ["med-cochrane", "predimed"] },
      { text: "In people who already had heart disease, 87 had a major event, against 111 on a low-fat diet.", study: "Randomised trial in Spain, 1,002 adults, 7 years", limit: "No difference was seen in the 175 women. An olive oil foundation paid part of the cost.", s: ["cordioprev"] },
      { text: "Its LDL benefit still showed at 12 months, when most benefits of named diets had faded.", study: "Review of 121 trials of 14 diets, 21,942 people", s: ["diets-14"] },
    ],
    watch: [
      { text: "Oil and nuts are dense. A tablespoon of olive oil has about 120 kcal.", s: ["usda-sr"] },
      { text: "Wine is often listed. WHO says no amount is free of risk.", s: ["who-alcohol"] },
    ],
    home: { text: "Misir, shiro, gomen, salad and fish already fit. The change is the fat: less kibbeh, more liquid oil. In a US study, olive oil did no better than other plant oils combined.", s: ["olive-mortality"] },
    day: {
      note: "Olive oil in every meal, fish at night",
      meals: [
        { name: "Breakfast", items: [["greek-yoghurt", 245], ["walnuts", 30], ["strawberries", 152], ["honey", 10.5]] },
        { name: "Lunch", items: [["pita", 64], ["hummus", 60], ["cucumber", 150.5], ["tomato", 123], ["feta", 38], ["olives", 35.2], ["olive-oil", 13.5]] },
        { name: "Snack", items: [["apple", 182], ["almonds", 30]] },
        { name: "Dinner", items: [["salmon", 125], ["potato", 160], ["broccoli", 156], ["olive-oil", 13.5]] },
      ],
    },
    video: { id: "2N0cRpuWz5U", note: "The basics in five minutes." },
  },
  {
    slug: "dash", name: "DASH", line: "Built by researchers to lower blood pressure",
    best: "Lowers blood pressure within weeks", weak: "A lot of fresh food to buy and prepare",
    eat: ["Vegetables and fruit at every meal", "Low-fat milk and yoghurt", "Whole grains", "Legumes, nuts, fish and poultry"],
    less: "Salt, sweet drinks, sweets, fatty meat",
    found: [
      { text: "The upper blood pressure number fell 5.5 mmHg more than on a typical US diet. In people with hypertension it fell 11.4 more.", study: "Randomised trial, 459 adults, 8 weeks", s: ["dash"] },
      { text: "At six months people had lost 3.6 kg more than on their usual diet.", study: "Review of 121 trials of 14 diets", limit: "Weight effects of named diets shrink by 12 months.", s: ["diets-14"] },
    ],
    watch: [{ text: "It is high in potassium. In chronic kidney disease, potassium is adjusted to blood results.", s: ["niddk-ckd"] }],
    home: { text: "Low-fat yoghurt, gomen, fosolia, banana and lentils cover most of it. The hidden part is salt, because many berbere and mitmita mixes already contain it." },
    day: {
      note: "High in potassium and calcium, low in salt",
      meals: [
        { name: "Breakfast", items: [["oats", 60.75], ["yoghurt-low", 245], ["banana", 118], ["almonds", 30]] },
        { name: "Lunch", items: [["chicken-breast", 120], ["brown-rice", 202], ["spinach", 180], ["carrot", 72], ["olive-oil", 9]] },
        { name: "Snack", items: [["yoghurt-low", 245], ["orange", 131]] },
        { name: "Dinner", items: [["lentils", 198], ["bread-whole", 60], ["tomato", 123], ["cucumber", 150.5], ["avocado", 100], ["olive-oil", 4.5]] },
      ],
    },
  },
  {
    slug: "nordic", name: "Nordic", line: "The cold-climate answer to the Mediterranean diet",
    best: "Lower LDL and blood pressure", weak: "Only six small trials",
    eat: ["Oats, barley and rye", "Cabbage, beetroot, carrots and other roots", "Berries and apples", "Oily fish", "Rapeseed oil"],
    less: "Red meat, sweets, butter",
    found: [
      { text: "LDL fell by 0.26 mmol/L, the upper blood pressure number by 3 mmHg and weight by 2 kg.", study: "Review of 6 trials, 717 people", limit: "Small trials, and low certainty for LDL.", s: ["nordic-review"] },
      { text: "Those who followed it most closely had 7% less heart and blood vessel disease.", study: "The same review, 15 long studies, over a million people", limit: "They were observed, not assigned a diet, so other habits may explain it.", s: ["nordic-review"] },
    ],
    watch: [{ text: "Smoked and salted fish is part of the tradition and can carry a lot of salt." }],
    home: { text: "Closer than it looks. Kolo and beso are barley, and cabbage, beetroot, carrot and potato are in every market. Tinned sardines stand in for herring." },
    day: {
      note: "Barley, roots, berries and oily fish",
      meals: [
        { name: "Breakfast", items: [["oats", 81], ["milk", 244], ["blueberries", 148], ["walnuts", 15]] },
        { name: "Lunch", items: [["sardines", 92], ["bread-whole", 90], ["beetroot", 100], ["cucumber", 150.5], ["yoghurt-low", 122.5]] },
        { name: "Snack", items: [["apple", 182], ["kolo", 30]] },
        { name: "Dinner", items: [["salmon", 125], ["potato", 240], ["cabbage", 150], ["carrot", 72], ["oil", 13.5]] },
      ],
    },
  },
  {
    slug: "japanese", name: "Japanese", line: "Rice, fish, soya and vegetables in many small dishes",
    best: "Fewer deaths among people who follow it closely", weak: "Often very salty",
    eat: ["Rice or noodles with most meals", "Fish more often than meat", "Tofu, edamame and miso", "Vegetables, mushrooms and seaweed", "Green tea, unsweetened"],
    less: "Large portions, fried food, sweets",
    found: [{ text: "People who followed Japan's food guide most closely had a 15% lower death rate than those who followed it least.", study: "79,594 adults in Japan, about 15 years", limit: "Observational. It tested a balanced diet, not sushi or any single food.", s: ["jp-guide"] }],
    watch: [{ text: "One tablespoon of soy sauce has about 2.2 g of salt. WHO's limit is 5 g for the whole day.", s: ["usda-sr", "who-sodium"] }],
    home: { text: "The idea travels better than the ingredients: a bowl of grain, a piece of fish, a legume and two vegetables. Tilapia, rice, chickpeas, cabbage and carrot do the job." },
    day: {
      note: "Miso and tofu are in the count, and so is their salt",
      meals: [
        { name: "Breakfast", items: [["rice", 158], ["egg", 50], ["tofu", 126], ["miso", 17], ["mushrooms", 70]] },
        { name: "Lunch", items: [["salmon", 125], ["rice", 237], ["edamame", 77.5], ["cucumber", 150.5], ["avocado", 50]] },
        { name: "Snack", items: [["orange", 131], ["cashews", 30]] },
        { name: "Dinner", items: [["shrimp", 85], ["rice", 237], ["cabbage", 150], ["carrot", 72], ["oil", 9]] },
      ],
    },
  },
  {
    slug: "vegetarian", name: "Vegetarian", line: "No meat or fish, but eggs and dairy stay",
    best: "Less heart disease over 18 years", weak: "Slightly more strokes in the same study",
    eat: ["Legumes every day", "Eggs, milk, yoghurt and cheese", "Whole grains, nuts and seeds", "Vegetables and fruit"],
    less: "Meat, poultry and fish",
    found: [
      { text: "Ten fewer cases of heart disease and three more strokes per 1,000 people over ten years, compared with meat eaters.", study: "48,188 UK adults, 18 years", limit: "Observational and mostly white. Vegans are counted with the vegetarians.", s: ["epic-heart"] },
      { text: "Hip fractures were 25% more common than in meat eaters.", study: "About 55,000 UK adults, 18 years", limit: "Partly explained by lower weight, calcium and protein.", s: ["epic-fracture"] },
    ],
    watch: [{ text: "Vitamin B12 comes only from eggs and dairy here, so a day without them has almost none.", s: ["lpi-b12"] }],
    home: { text: "A fasting plate plus an egg, ayib or ergo. Few cuisines make it this easy." },
    day: {
      note: "Eggs, dairy and two legumes",
      meals: [
        { name: "Breakfast", items: [["egg", 100], ["bread-whole", 60], ["tomato", 123], ["mushrooms", 70], ["olive-oil", 4.5]] },
        { name: "Lunch", items: [["chickpeas", 246], ["rice", 158], ["spinach", 180], ["yoghurt-low", 122.5], ["oil", 9]] },
        { name: "Snack", items: [["greek-yoghurt", 245], ["blueberries", 148], ["almonds", 30]] },
        { name: "Dinner", items: [["pasta-whole", 117], ["mozzarella", 56], ["broccoli", 156], ["tomato", 123], ["olive-oil", 9]] },
      ],
    },
  },
  {
    slug: "vegan", name: "Vegan", line: "Plants only, all year",
    best: "LDL falls within weeks", weak: "No B12 without a supplement, weaker bones",
    eat: ["Legumes, tofu or soya at every meal", "Whole grains", "Nuts and seeds", "Vegetables and fruit", "Fortified milk alternatives"],
    less: "Every animal food, eggs and dairy included",
    found: [
      { text: "The vegan twin's LDL fell 14 mg/dL more in eight weeks, and weight 1.9 kg more.", study: "Randomised trial, 22 pairs of identical twins", limit: "Short, and calories weren't matched. The vegan twins were less satisfied with their food.", s: ["vegan-twins"] },
      { text: "Fifteen more hip fractures per 1,000 people over ten years than in meat eaters.", study: "About 55,000 UK adults, 18 years", limit: "Observational, and mostly white women.", s: ["epic-fracture"] },
    ],
    watch: [
      { text: "Vitamin B12 has to come from fortified food or a supplement.", s: ["lpi-b12"] },
      { text: "Protein and calcium need planning. Low intake of both partly explains the fractures.", s: ["epic-fracture"] },
    ],
    home: { text: "Fasting food is vegan already. The difference is time. Fasts end and B12 stores last for years, but a lifelong vegan diet empties them.", s: ["lpi-b12"] },
    day: {
      note: "Its B12 comes only from fortified soya milk, and much of its calcium from tofu set with calcium",
      meals: [
        { name: "Breakfast", items: [["oats", 81], ["soymilk", 243], ["banana", 118], ["chia", 12], ["almonds", 15]] },
        { name: "Lunch", items: [["quinoa", 185], ["chickpeas", 164], ["avocado", 50], ["tomato", 123], ["spinach", 90], ["olive-oil", 4.5]] },
        { name: "Snack", items: [["soymilk", 243], ["orange", 131], ["cashews", 30]] },
        { name: "Dinner", items: [["tofu", 126], ["rice", 158], ["broccoli", 156], ["carrot", 72], ["oil", 9]] },
      ],
    },
  },
  {
    slug: "low-carb-keto", name: "Low-carb and keto", line: "Bread, injera and sugar out, fat and protein up",
    best: "Better blood sugar for about six months", weak: "Raises LDL, and the lead fades within a year",
    eat: ["Meat, fish and eggs", "Cheese, oil, avocado and nuts", "Leafy and other low-starch vegetables", "Keto means under about 50 g of carbohydrate a day"],
    less: "Injera, bread, rice, pasta, potatoes, sugar, most fruit and legumes",
    found: [
      { text: "About 1 kg more weight lost than on a balanced diet, both in the first months and after one to two years.", study: "Cochrane review, 61 trials, 6,925 people", limit: "The reviewers call this little or no difference.", s: ["lowcarb-cochrane"] },
      { text: "At six months, 57% of people with type 2 diabetes had blood sugar below the diabetes line, against 31% on other diets.", study: "Review of 23 trials, 1,357 people", limit: "Many still took medicines. LDL and quality of life tended to worsen by 12 months.", s: ["lowcarb-t2d"] },
      { text: "Keto cut seizures in children whose epilepsy didn't respond to medicine. It lowered triglycerides and raised LDL in adults with type 2 diabetes.", study: "Umbrella review, 68 trials", limit: "Half of the trials had 42 people or fewer.", s: ["keto-umbrella"] },
    ],
    watch: [
      { text: "In diabetes trials, medicines had to be lowered, because blood sugar can drop too far.", s: ["lowcarb-t2d"] },
      { text: "In one trial, 68% had constipation and 60% headaches, against 35% and 40% on the low-fat diet.", s: ["diets-14"] },
      { text: "Healthy adults on keto lost 3.7 kg, of which 1.3 kg was muscle.", s: ["keto-umbrella"] },
    ],
    home: { text: "Half a large injera has about 46 g of carbohydrate, nearly a whole keto day. Tibs with gomen and ayib fits. Shiro and misir mostly don't.", s: ["usda-sr"] },
    day: {
      note: "A keto day. Compare its fibre with the others",
      meals: [
        { name: "Breakfast", items: [["egg", 150], ["cheddar", 28], ["spinach", 90], ["olive-oil", 9]] },
        { name: "Lunch", items: [["chicken-breast", 120], ["avocado", 150], ["lettuce", 72], ["cucumber", 75], ["olive-oil", 13.5]] },
        { name: "Snack", items: [["walnuts", 30], ["olives", 35.2], ["cheddar", 28]] },
        { name: "Dinner", items: [["salmon", 125], ["broccoli", 156], ["butter", 14.1], ["feta", 38]] },
      ],
    },
    video: { id: "AsLGoU7eQsM", note: "A doctor weighs up keto in seven minutes." },
  },
  {
    slug: "intermittent-fasting", name: "Intermittent fasting", line: "It changes when you eat, not what",
    best: "Works about as well as cutting calories", weak: "No better than that over six months",
    eat: ["16:8 puts all food into eight hours", "5:2 is two very small days a week", "Alternate-day is every second day very small or empty", "On eating days, any healthy pattern"],
    less: "Eating late, grazing, drinks with sugar during the fast",
    found: [{ text: "Compared with eating freely, people lost 1.7 kg with a daily window, 2.4 kg with 5:2 and 3.4 kg with alternate days. Ordinary calorie cutting took off 2.1 kg.", study: "Review of 99 trials, 6,582 adults", limit: "Half lasted 12 weeks or less. In trials of 24 weeks or more, fasting and calorie cutting came out level.", s: ["if-review"] }],
    watch: [{ text: "Side effects in trials were mostly mild. Religious fasts were left out, so these results don't describe them.", s: ["if-review"] }],
    home: { text: "Orthodox fasting changes both hours and foods, so it is a different thing. The shared lesson is that the first meal decides the day: legumes and vegetables before bread and oil." },
    day: {
      note: "All food between 12:00 and 20:00",
      meals: [
        { name: "12:00", items: [["chicken-breast", 120], ["quinoa", 277.5], ["avocado", 100], ["tomato", 123], ["cucumber", 75], ["olive-oil", 9]] },
        { name: "16:00", items: [["greek-yoghurt", 245], ["blueberries", 148], ["almonds", 30], ["honey", 21]] },
        { name: "19:30", items: [["salmon", 125], ["potato", 240], ["asparagus", 90], ["olive-oil", 9]] },
      ],
    },
    video: { id: "xrZMYVDcjZI", note: "The claims and the limits in under six minutes." },
  },
  {
    slug: "high-protein", name: "High-protein", line: "The gym diet: protein at every meal, plus strength training",
    best: "A little more muscle if you also lift", weak: "Extra does nothing past about 1.6 g per kg",
    eat: ["20–40 g of protein at each meal", "Lean meat, fish, eggs, yoghurt and legumes", "Enough grain and fruit to train on", "Whey only when food falls short"],
    less: "Sugary shakes and bars sold as protein",
    found: [
      { text: "Extra protein added muscle and strength to training, with no more gain above about 1.6 g per kg a day.", study: "Review of 49 trials, 1,863 people who lifted", s: ["protein-training"] },
      { text: "Higher protein helps people feel full and keep muscle while losing weight.", study: "Review of trials", s: ["protein-weight"] },
    ],
    watch: [
      { text: "In chronic kidney disease, protein is adjusted to blood results.", s: ["niddk-ckd"] },
      { text: "Processed meat is a proven cause of bowel cancer and red meat a probable one, so the source matters.", s: ["who-meat"] },
    ],
    home: { text: "Two eggs, a cup of misir and a cup of milk give about 38 g of protein. No powder needed.", s: ["usda-sr"] },
    day: {
      note: "Protein in four portions of about 30 g or more",
      meals: [
        { name: "Breakfast", items: [["egg", 100], ["bread-whole", 60], ["greek-yoghurt", 245], ["strawberries", 152]] },
        { name: "Lunch", items: [["chicken-breast", 120], ["brown-rice", 202], ["broccoli", 156], ["olive-oil", 9]] },
        { name: "After training", items: [["whey", 32], ["milk", 244], ["banana", 118]] },
        { name: "Dinner", items: [["steak", 170], ["potato", 160], ["asparagus", 90], ["olive-oil", 9]] },
      ],
    },
  },
  {
    slug: "paleo", name: "Paleo", line: "Only what hunters and gatherers might have eaten",
    best: "A smaller waist after a few months", weak: "Bans legumes and grains without good reason",
    eat: ["Meat, fish and eggs", "Vegetables, roots and fruit", "Nuts and seeds"],
    less: "Grains, legumes, dairy, sugar, salt and processed food",
    found: [{ text: "Waists shrank 2.4 cm more than on guideline diets, and triglycerides fell more.", study: "Review of 4 trials, 159 people, up to 6 months", limit: "Tiny and short.", s: ["paleo-meta"] }],
    watch: [{ text: "Without dairy, legumes or teff, calcium is hard to reach. The day below shows it." }],
    home: { text: "It would remove injera, shiro, misir and ergo, the core of the Ethiopian table. Keeping the vegetables and dropping the sugar brings most of what makes sense in it." },
    day: {
      note: "No grain, legume or dairy",
      meals: [
        { name: "Breakfast", items: [["egg", 150], ["avocado", 100], ["tomato", 123], ["olive-oil", 4.5]] },
        { name: "Lunch", items: [["salmon", 125], ["sweet-potato", 151], ["spinach", 90], ["olive-oil", 13.5]] },
        { name: "Snack", items: [["apple", 182], ["almonds", 30], ["walnuts", 15]] },
        { name: "Dinner", items: [["steak", 170], ["sweet-potato", 151], ["broccoli", 156], ["olive-oil", 9]] },
      ],
    },
  },
  {
    slug: "carnivore", name: "Carnivore", line: "Meat, eggs and little else",
    best: "Fans report feeling better", weak: "No controlled trial, no fibre, very high LDL",
    eat: ["Beef and other meat every day", "Eggs", "Often butter and cheese", "Sometimes liver and other organs"],
    less: "All plants",
    found: [{ text: "95% said their health had improved. In those who shared blood tests, the middle LDL value was 172 mg/dL, which is very high.", study: "Online survey of 2,029 followers, found through social media", limit: "Self-reported by people who liked it. Those who had quit weren't asked.", s: ["carnivore-survey"] }],
    watch: [
      { text: "High LDL causes heart disease, and the harm builds up over years.", s: ["ldl-causal"] },
      { text: "Red meat is a probable cause of bowel cancer, and processed meat a proven one.", s: ["who-meat"] },
      { text: "The day below has no fibre and no vitamin C that the database can measure." },
    ],
    home: { text: "Tibs, kitfo and dulet would fit. Eaten raw, beef is how people catch tapeworm.", s: ["et-taenia"] },
    day: {
      note: "Shown so you can compare the numbers",
      meals: [
        { name: "Breakfast", items: [["egg", 150], ["steak", 85], ["butter", 9.4]] },
        { name: "Lunch", items: [["ribeye", 170], ["butter", 9.4]] },
        { name: "Dinner", items: [["ribeye", 170], ["egg", 100], ["cheddar", 56]] },
      ],
    },
  },
  {
    slug: "gluten-free", name: "Gluten-free", line: "Essential in coeliac disease, a fashion for most others",
    best: "The treatment for coeliac disease", weak: "No heart benefit for anyone else",
    eat: ["Teff, rice, maize, potato and quinoa", "Legumes, nuts and seeds", "Fresh meat, fish, eggs and dairy", "Vegetables and fruit"],
    less: "Wheat, barley and rye, so also kinche, beso, kolo and most bread and pasta",
    found: [
      { text: "In people without coeliac disease, those who ate the most and the least gluten had a similar risk of heart disease.", study: "110,017 US health professionals, 26 years", limit: "Observational. The authors warn that avoiding gluten can mean fewer whole grains.", s: ["gluten-heart"] },
      { text: "In coeliac disease, gluten damages the gut, and a gluten-free diet for life is the treatment.", study: "US National Institutes of Health", s: ["niddk-celiac"] },
    ],
    watch: [
      { text: "Special gluten-free products cost considerably more than ordinary ones.", s: ["gluten-heart"] },
      { text: "Stopping gluten before a coeliac test can hide the disease.", s: ["niddk-celiac"] },
    ],
    home: { text: "Pure teff has no gluten. Mixed injera often contains wheat or barley, and mills can contaminate the flour.", s: ["niddk-celiac"] },
    day: {
      note: "Teff, rice and potato in place of wheat",
      meals: [
        { name: "Breakfast", items: [["egg", 100], ["injera", 75], ["tomato", 123], ["avocado", 50], ["olive-oil", 4.5]] },
        { name: "Lunch", items: [["quinoa", 185], ["chicken-breast", 120], ["cucumber", 150.5], ["feta", 38], ["olive-oil", 9]] },
        { name: "Snack", items: [["greek-yoghurt", 245], ["mango", 165], ["cashews", 30]] },
        { name: "Dinner", items: [["injera", 150], ["lentils", 148.5], ["gomen", 190], ["oil", 9]] },
      ],
    },
  },
];

/** The nutrients shown under each sample day. They reveal a diet's weak spot better than words do. */
export const DAY_NUTRIENTS: Nutrient[] = ["protein", "carbs", "fibre", "calcium", "iron", "vitC", "b12"];

export type Verdict = "yes" | "depends" | "no";
export const WORTH: { name: string; verdict: Verdict; text: string; s: SourceId[] }[] = [
  { name: "More fruit and vegetables", verdict: "yes", text: "At least 400 g a day is WHO's advice. Any kind, fresh or frozen, local or imported.", s: ["who-diet"] },
  { name: "Nuts", verdict: "yes", text: "A trial that gave people 30 g a day within a Mediterranean diet saw about 30% fewer major heart events. Peanuts are the cheap member of the family.", s: ["predimed"] },
  { name: "Fish", verdict: "yes", text: "Fish eaters had less heart disease in a long UK study. Tinned sardines with bones also bring calcium.", s: ["epic-heart", "usda-sr"] },
  { name: "Creatine, if you lift weights", verdict: "yes", text: "The best supported strength supplement, at 3–5 g a day of the plain monohydrate. It does little without training.", s: ["creatine"] },
  { name: "Extra virgin olive oil", verdict: "depends", text: "A good oil, and people who used it lived longer in a US study. So did people who used other plant oils. Buy it for the taste.", s: ["olive-mortality"] },
  { name: "Whey protein powder", verdict: "depends", text: "Useful when food can't reach your protein target. A scoop has about 25 g, the same as four eggs.", s: ["protein-training", "usda-sr"] },
  { name: "Single vitamins", verdict: "depends", text: "Worth it for a real gap: B12 for vegans, iron and folic acid in pregnancy, or a shortage shown by a test.", s: ["lpi-b12", "who-ifa"] },
  { name: "Fresh juice", verdict: "depends", text: "A glass now and then is fine. It loses most of the fibre and doesn't lower diabetes risk the way whole fruit seems to. Eat the orange.", s: ["juice-diabetes"] },
  { name: "Organic food", verdict: "depends", text: "No strong evidence that it is more nutritious. Pesticide traces in urine drop within days, but no long trial has tested whether that improves health.", s: ["organic-review", "organic-health"] },
  { name: "Daily multivitamin", verdict: "no", text: "Healthy adults who took one every day didn't live longer, among 390,124 people followed for over 20 years.", s: ["multivitamin-deaths"] },
  { name: "Fish oil capsules for the heart", verdict: "no", text: "Little or no effect on deaths or cardiovascular events in 86 trials, and at most a slight drop in coronary events and deaths.", s: ["omega3-cochrane"] },
  { name: "Detox teas and juice cleanses", verdict: "no", text: "No good trial shows they clear toxins or keep weight off. Some teas have been linked to liver injury and dangerously low sodium, and some held undeclared drugs.", s: ["detox-review", "nccih-detox", "detox-tea"] },
  { name: "Coconut oil as a health food", verdict: "no", text: "Reviews disagree on LDL: one of 16 trials found a rise of 10 mg/dL against other plant oils, a later one of 7 found no clear difference. The later one found no benefit for weight either.", s: ["coconut-meta", "coconut-2022"] },
  { name: "Alkaline water", verdict: "no", text: "Food and water change the acidity of urine, not of blood. A review found no study showing that it prevents or treats cancer.", s: ["alkaline-cancer"] },
  { name: "Gluten-free products without coeliac disease", verdict: "no", text: "No link between gluten and heart disease in 110,017 people. The special products cost more.", s: ["gluten-heart"] },
  { name: "Red wine for the heart", verdict: "no", text: "WHO says no form of alcohol is risk-free, and it causes several cancers.", s: ["who-alcohol"] },
];

/** The imported food, its local match, and the nutrients people buy it for. Values come from the food table. */
export const TWINS: { world: string; local: string; show: Nutrient[]; note: string }[] = [
  { world: "quinoa-raw", local: "teff-flour", show: ["protein", "iron", "calcium"], note: "Quinoa has a touch more protein. Teff has far more iron and calcium." },
  { world: "salmon", local: "sardines", show: ["protein", "calcium", "b12"], note: "Salmon has about twice the omega-3 (2.2 g against 1.0 g). Sardines have the calcium." },
  { world: "almonds", local: "peanuts", show: ["protein", "magnesium", "calcium"], note: "Almonds lead on calcium. Protein is higher in peanuts." },
  { world: "chia", local: "telba", show: ["fibre", "magnesium", "calcium"], note: "Both are rich in plant omega-3. Grind telba, or it passes through whole." },
  { world: "blueberries", local: "guava", show: ["vitC", "fibre", "potassium"], note: "Guava has over twenty times the vitamin C." },
  { world: "asparagus", local: "gomen", show: ["calcium", "vitA", "fibre"], note: "Gomen is the stronger vegetable by a distance." },
  { world: "greek-yoghurt", local: "ergo", show: ["protein", "calcium", "kcal"], note: "Straining triples the protein. Strain ergo through a cloth to get close." },
  { world: "whey", local: "milk-powder", show: ["protein", "calcium", "kcal"], note: "Whey is purer protein. Milk powder adds energy, which helps if you are gaining." },
];

export const OUT_RULES: Cited[] = [
  { text: "**Expect a big plate.** The average sit-down meal held 1,317 kcal in six countries, before drinks, starters and dessert.", s: ["restaurant-energy"] },
  { text: "**Fast food isn't the worst.** It averaged 809 kcal, a third less than sit-down meals.", s: ["restaurant-energy"] },
  { text: "**Share, or take half home.** Decide before the food arrives." },
  { text: "**Order a vegetable first,** then the main dish. Ask for sauce and dressing on the side." },
  { text: "**Eating halal?** Ask how the meat was slaughtered, and about wine, lard or animal rennet in the dish." },
  { text: "**Drink water.** A bottle of cola adds about 140 kcal and doesn't fill you.", s: ["usda-sr", "ssb-weight"] },
];

export const CUISINES: { name: string; more: string; less: string; tip: string }[] = [
  { name: "Italian", more: "Grilled fish or chicken, tomato-based pasta, minestrone, thin pizza with vegetables", less: "Cream sauces, four-cheese pizza, garlic bread", tip: "Share one pizza and add a salad." },
  { name: "Indian", more: "Tandoori chicken or fish, dal, chana masala, plain rice or roti", less: "Butter chicken, korma, fried samosa and pakora, buttered naan", tip: "One rich curry and one dal between two people." },
  { name: "Chinese", more: "Steamed fish, stir-fried vegetables with tofu, chicken or shrimps, plain rice", less: "Sweet and sour, deep-fried dishes, fried rice", tip: "Leave the sauce on the plate. That is where the salt and oil are." },
  { name: "Japanese", more: "Sashimi, sushi with fish, edamame, grilled fish set, soba", less: "Tempura, rolls with mayonnaise, noodle broth to the last drop", tip: "Go easy on the soy sauce. In pregnancy, choose the cooked dishes." },
  { name: "Lebanese and Turkish", more: "Hummus, tabbouleh, fattoush, grilled chicken or fish, lentil soup", less: "Fried kibbeh and falafel in large numbers, baklava, piles of bread", tip: "Order cold mezze to share and one grill." },
  { name: "Burgers and steak", more: "A single burger with salad, a lean steak with vegetables, grilled chicken", less: "Double patties, extra cheese, large fries, milkshakes", tip: "Choose the fries or the dessert, not both." },
  { name: "Café and bakery", more: "Macchiato or coffee without sugar, eggs on wholegrain toast, yoghurt with fruit", less: "Croissants, cake, sweet iced coffees", tip: "A pastry is a dessert, even in the morning." },
  { name: "Hotel buffet", more: "One look around first, then half a plate of vegetables", less: "Little tastes of everything, second desserts", tip: "Use one plate, once, and sit far from the food." },
];

export const SWAPS: { name: string; from: Item[]; to: Item[] }[] = [
  { name: "Burger place", from: [["burger", 190], ["fries", 117], ["cola", 330]], to: [["burger", 95], ["lettuce", 72], ["tomato", 123], ["orange", 131]] },
  { name: "Pizza night", from: [["pizza", 428], ["cola", 330]], to: [["pizza", 214], ["lettuce", 72], ["cucumber", 75], ["olive-oil", 4.5]] },
  { name: "Steak house", from: [["ribeye", 170], ["fries", 117], ["butter", 14.1]], to: [["steak", 170], ["potato", 160], ["broccoli", 156], ["olive-oil", 4.5]] },
  { name: "Café breakfast", from: [["croissant", 114], ["orange-juice", 248]], to: [["egg", 100], ["bread-whole", 60], ["orange", 131]] },
  { name: "Dessert", from: [["ice-cream", 198]], to: [["ice-cream", 66], ["strawberries", 152]] },
];

export const OUT_VIDEO = { id: "jpPM4vxxjQ0", note: "Mayo Clinic's advice in three minutes." };
