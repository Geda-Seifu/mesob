import type { Item } from "../lib/foods.ts";
import type { Goal } from "../lib/nutrition.ts";
import type { Cited, Faq } from "./types";

export type Meal = { name: string; items: Item[]; why?: string };
export type Day = { title: string; note: string; meals: Meal[] };
export type Session = { name: string; how: string; does: string };

export type GoalGuide = {
  title: string;
  am: string;
  lead: string;
  rules: Cited[];
  /** Shares of the plate, adding up to 100. */
  plate: { name: string; share: number; examples: string }[];
  plateNote: string;
  eatMore: Cited[];
  eatLess: Cited[];
  combos: Meal[];
  days: Day[];
  training: Session[];
  trainingNote: Cited;
  stuck: Cited[];
  faq: Faq[];
  videos: { id: string; note: string }[];
};

export const GOALS: Record<Goal, GoalGuide> = {
  lose: {
    title: "Lose weight",
    am: "ክብደት መቀነስ",
    lead: "Eat a little less energy, keep the protein, and stay full with vegetables and legumes.",
    rules: [
      { text: "**Lose about half a kilo a week**, up to one at most. Eating roughly 500 kcal less than you use is a common start.", s: ["nhs-lose"] },
      { text: "**Protein at every meal**, 1.2–1.6 g per kg a day. It fills you and protects muscle.", s: ["protein-weight"] },
      { text: "**Half the plate vegetables.** You eat the same volume for far less energy.", s: ["usda-sr"] },
      { text: "**Walk most days, train strength twice a week.**", s: ["who-activity", "aerobic-resistance"] },
    ],
    plate: [
      { name: "Vegetables", share: 50, examples: "gomen, cabbage, fosolia, salad" },
      { name: "Protein", share: 25, examples: "misir, shiro, egg, fish, lean meat" },
      { name: "Staple", share: 25, examples: "injera, bread, potato, kinche" },
    ],
    plateNote: "Cook with one or two teaspoons of oil a person.",
    eatMore: [
      { text: "**Legumes.** A daily portion led to a small loss in trials, about 0.3 kg in six weeks, even without cutting calories.", s: ["pulses-weight"] },
      { text: "**Lean protein:** egg, fish, chicken without skin, low-fat yoghurt." },
      { text: "**High volume, low energy:** cabbage, tomato, gomen, papaya, soup." },
    ],
    eatLess: [
      { text: "**Sweet drinks and sugar in buna.** In trials, adding sweet drinks raised weight and removing them lowered it.", s: ["ssb-weight"] },
      { text: "**Oil and kibbeh.** One tablespoon of oil is about 120 kcal, the same as 350 g of cooked gomen.", s: ["usda-sr"] },
      { text: "**Crisps, biscuits, instant noodles, fried sambusa.** Much energy, little fullness.", s: ["upf-trial"] },
      { text: "**Beer and tej.** Alcohol has 7 kcal a gram and loosens your plan." },
    ],
    combos: [
      { name: "Injera, misir and a big gomen", items: [["injera", 150], ["lentils", 148.5], ["gomen", 190], ["tomato", 123], ["onion", 35], ["oil", 9]], why: "Fibre and protein together. The tomato helps you absorb the iron." },
      { name: "Two eggs with vegetables and bread", items: [["egg", 100], ["bread-whole", 60], ["tomato", 123], ["pepper", 74], ["onion", 35], ["oil", 4.5]], why: "A filling breakfast in ten minutes." },
      { name: "Ful with tomato and bread", items: [["ful", 212.5], ["bread-whole", 60], ["tomato", 123], ["onion", 35], ["oil", 4.5]], why: "Cheap, slow to digest, and fits fasting days." },
      { name: "Fish, potato and salad", items: [["fish", 130.5], ["potato", 160], ["lettuce", 72], ["tomato", 123], ["carrot", 72], ["oil", 9]], why: "The most protein for the least energy." },
      { name: "Yoghurt, papaya and telba", items: [["yoghurt-low", 184], ["papaya", 145], ["telba", 10.5]], why: "A snack that holds you until dinner." },
    ],
    days: [
      {
        title: "Ordinary day",
        note: "An example. Add a staple portion if your target is higher.",
        meals: [
          { name: "Breakfast", items: [["egg", 100], ["bread-whole", 60], ["tomato", 123], ["pepper", 74], ["oil", 4.5]] },
          { name: "Lunch", items: [["injera", 150], ["lentils", 148.5], ["gomen", 190], ["tomato", 123], ["oil", 9]] },
          { name: "Snack", items: [["yoghurt-low", 184], ["papaya", 145]] },
          { name: "Dinner", items: [["fish", 130.5], ["potato", 240], ["cabbage", 150], ["carrot", 72], ["oil", 9]] },
        ],
      },
      {
        title: "Fasting day",
        note: "Two meals and a snack, no animal food. Legumes carry the protein.",
        meals: [
          { name: "First meal", items: [["injera", 150], ["lentils", 99], ["shiro", 46], ["gomen", 190], ["tomato", 123], ["oil", 9]] },
          { name: "Snack", items: [["orange", 131], ["peanuts", 30]] },
          { name: "Evening", items: [["ful", 212.5], ["bread-whole", 90], ["tomato", 123], ["onion", 35], ["avocado", 50], ["telba", 10.5]] },
        ],
      },
      {
        title: "Bigger-budget day",
        note: "Supermarket food. The same rules: protein and vegetables first.",
        meals: [
          { name: "Breakfast", items: [["greek-yoghurt", 245], ["strawberries", 152], ["oats", 40.5], ["chia", 12]] },
          { name: "Lunch", items: [["chicken-breast", 120], ["quinoa", 138.75], ["cucumber", 150.5], ["tomato", 123], ["olive-oil", 9]] },
          { name: "Snack", items: [["apple", 182], ["almonds", 15]] },
          { name: "Dinner", items: [["salmon", 125], ["broccoli", 156], ["potato", 160], ["olive-oil", 4.5]] },
        ],
      },
    ],
    training: [
      { name: "Brisk walking", how: "30–45 minutes, 5 days", does: "Burns fat, easy on joints, free" },
      { name: "Strength", how: "20–30 minutes, 2 days", does: "Keeps the muscle you have" },
      { name: "Something hard or fun", how: "20 minutes, 1–2 days: rope, stairs, eskista, football", does: "More energy in less time" },
      { name: "Daily movement", how: "Take stairs, stand up every hour", does: "Adds up more than one workout" },
    ],
    trainingNote: { text: "In an eight-month trial, aerobic exercise took off more fat and strength training added muscle, so do some of each. Across trials in people with overweight, every 30 minutes a week took off about half a kilo. Food does the rest.", s: ["aerobic-resistance", "aerobic-dose"] },
    stuck: [
      { text: "Weigh at the same time, a few mornings a week, and compare weekly averages. Water moves daily weight by a kilo or more." },
      { text: "Measure the oil and the sugar for one week. That is usually where it hides." },
      { text: "No change for three or four weeks? Take off about 150 kcal or add 20 minutes of walking a day." },
      { text: "Every two or three months, eat at maintenance for two weeks. A pause is easier to keep than a collapse." },
    ],
    faq: [
      { q: "Do I have to give up injera?", a: "No. Eat about half a large one per meal and let vegetables fill the rest." },
      { q: "Should I skip breakfast?", a: "Your choice. In trials, adding breakfast didn't help people lose weight. If skipping makes you snack more, eat it.", s: ["breakfast-weight"] },
      { q: "Can I lose 10 kg in a month?", a: "Not safely. Very fast loss takes muscle and can cause gallstones, and it usually comes back.", s: ["niddk-gallstones"] },
      { q: "Do I need to count calories?", a: "Not forever. Counting for a week or two teaches you portions. People who record food or weight tend to lose more, though the evidence is weak.", s: ["self-monitoring"] },
      { q: "Will I have loose skin or lose my shape?", a: "Slow loss, protein and strength training help. Some loose skin after a big loss is normal." },
      { q: "What if I overeat one day?", a: "Nothing. Eat your next normal meal. Don't punish it with fasting or exercise." },
    ],
    videos: [
      { id: "wEWt4ag7nFo", note: "Losing weight with Ethiopian food, in Amharic." },
      { id: "aqRIRqsGdks", note: "Mayo Clinic shows the basic dumbbell moves. Bottles of water work too." },
    ],
  },
  gain: {
    title: "Gain weight",
    am: "ክብደት መጨመር",
    lead: "Eat more often, add energy to food you already like, and train so that the gain is muscle.",
    rules: [
      { text: "**Add 300–500 kcal a day** and gain slowly, about a quarter to half a kilo a week.", s: ["nhs-gain"] },
      { text: "**Eat more often:** three meals and two or three snacks, even when you aren't hungry.", s: ["nhs-gain"] },
      { text: "**Protein 1.2–1.6 g per kg a day**, spread over meals.", s: ["protein-training"] },
      { text: "**Strength training three days a week.** It adds muscle, so less of the gain is fat.", s: ["aerobic-resistance"] },
    ],
    plate: [
      { name: "Staple", share: 40, examples: "injera, rice, pasta, genfo, potato" },
      { name: "Protein", share: 35, examples: "thick shiro, egg, meat, beans, milk" },
      { name: "Vegetables", share: 25, examples: "gomen, carrot, tomato, avocado" },
    ],
    plateNote: "Then add something rich on top: avocado, peanut butter, sesame, an egg or a spoon of oil.",
    eatMore: [
      { text: "**Nuts, seeds and their butters.** 30 g of peanut butter adds about 180 kcal and 7 g of protein.", s: ["usda-sr"] },
      { text: "**Drinks that feed you:** milk, beso with milk, thick atmit. Drinks fill you less than food." },
      { text: "**Milk powder** stirred into porridge, tea or soup. 25 g adds about 125 kcal and 7 g of protein.", s: ["usda-sr"] },
      { text: "**Avocado, eggs, dates and bananas** between meals." },
    ],
    eatLess: [
      { text: "**Soft drinks and sweets as your plan.** They add fat and kill appetite for real food." },
      { text: "**Water or soup just before eating.** Drink with or after the meal." },
      { text: "**Coffee and khat before meals.** Both dull hunger.", s: ["khat-review"] },
      { text: "**Weight-gain pills and syrups.** Some contain steroids or appetite drugs with serious side effects." },
    ],
    combos: [
      { name: "Injera, thick shiro, egg and avocado", items: [["injera", 225], ["shiro", 46], ["egg", 50], ["avocado", 100], ["onion", 35], ["oil", 13.5]], why: "Everyday food, simply denser." },
      { name: "Peanut butter and banana bread with milk", items: [["bread-whole", 90], ["peanut-butter", 40], ["banana", 118], ["milk", 244]], why: "No cooking. Good after training." },
      { name: "Rich genfo", items: [["beso", 83.5], ["milk", 244], ["milk-powder", 24], ["peanut-butter", 24], ["kibbeh", 4.5]], why: "Soft, warm and easy when you have no appetite." },
      { name: "Rice, lentils and beef", items: [["rice", 237], ["lentils", 148.5], ["beef", 85], ["carrot", 72], ["oil", 13.5]], why: "Grain and legume complete each other, and the beef brings iron and B12." },
      { name: "Beso shake", items: [["beso", 46.5], ["milk", 305], ["banana", 118], ["sesame", 18]], why: "A meal in a bottle." },
    ],
    days: [
      {
        title: "Ordinary day",
        note: "An example. Drop a snack if your target is lower.",
        meals: [
          { name: "Breakfast", items: [["beso", 55.5], ["milk", 244], ["milk-powder", 24], ["banana", 118]] },
          { name: "Snack", items: [["bread-whole", 60], ["peanut-butter", 32]] },
          { name: "Lunch", items: [["injera", 225], ["shiro", 46], ["egg", 50], ["gomen", 142.5], ["avocado", 100], ["oil", 13.5]] },
          { name: "Snack", items: [["ergo", 184], ["dates", 35], ["peanuts", 30]] },
          { name: "Dinner", items: [["rice", 237], ["lentils", 148.5], ["beef", 85], ["carrot", 72], ["oil", 9]] },
        ],
      },
      {
        title: "Fasting day",
        note: "Hard to do in few meals, so use nuts, seeds and avocado, and eat as often as your fast allows.",
        meals: [
          { name: "First meal", items: [["injera", 300], ["shiro", 69], ["lentils", 99], ["gomen", 142.5], ["avocado", 100], ["oil", 20.5]] },
          { name: "Snack", items: [["beso", 55.5], ["banana", 118], ["sesame", 22.5], ["dates", 35]] },
          { name: "Evening", items: [["pasta", 279], ["chickpeas", 164], ["tomato", 123], ["oil", 13.5]] },
          { name: "Before bed", items: [["bread-whole", 60], ["peanut-butter", 40]] },
        ],
      },
      {
        title: "Bigger-budget day",
        note: "Supermarket food. Nuts, oily fish and whole dairy do the work, not fast food.",
        meals: [
          { name: "Breakfast", items: [["oats", 81], ["milk", 244], ["banana", 118], ["walnuts", 15], ["honey", 10.5]] },
          { name: "Snack", items: [["greek-yoghurt-whole", 245], ["blueberries", 148], ["almonds", 30]] },
          { name: "Lunch", items: [["chicken-breast", 120], ["rice", 237], ["avocado", 100], ["broccoli", 156], ["olive-oil", 9]] },
          { name: "Snack", items: [["bread-whole", 60], ["cheddar", 28], ["apple", 182]] },
          { name: "Dinner", items: [["salmon", 125], ["pasta", 186], ["spinach", 90], ["olive-oil", 13.5]] },
        ],
      },
    ],
    training: [
      { name: "Strength, whole body", how: "40 minutes, 3 days with a rest day between", does: "Turns extra food into muscle" },
      { name: "Make it harder", how: "Each week add a repetition, a set or some weight", does: "Without this, growth stops" },
      { name: "Easy walking", how: "20–30 minutes, 2–3 days", does: "Heart, sleep and appetite" },
      { name: "Sleep", how: "7–9 hours", does: "Muscle is repaired here" },
    ],
    trainingNote: { text: "You don't have to avoid cardio. Keep it easy and eat for it. Extra protein adds a little more muscle when you also lift.", s: ["protein-training"] },
    stuck: [
      { text: "No gain for two weeks? Add one snack of about 200 kcal, such as milk with a banana." },
      { text: "Full too fast? Make food denser, not bigger: oil, peanut butter, milk powder." },
      { text: "Waist growing faster than strength? Cut the surplus in half." },
      { text: "Losing weight without trying, or eating well and never gaining? Get checked for worms, TB, thyroid disease, diabetes and coeliac disease." },
    ],
    faq: [
      { q: "I eat a lot and stay thin. Why?", a: "Usually it is less than it feels, or you move a lot. Write down three days honestly and add them up. If the total is high, see a doctor." },
      { q: "Do I need a mass gainer or protein powder?", a: "No. Milk, beso, banana and peanut butter do the same for less money.", s: ["issn-protein"] },
      { q: "Do multivitamins make you gain weight?", a: "No. They have no energy. They help only if you were deficient." },
      { q: "Can I choose where I gain?", a: "Fat, no. Muscle, yes: train the part you want to grow. For hips and thighs, that means squats, lunges and glute bridges." },
      { q: "How much of the gain will be muscle?", a: "Nobody can promise a share, and the ideal surplus isn't known. Training, enough protein and a slow pace tilt it towards muscle.", s: ["surplus"] },
      { q: "Is it bad to eat before bed?", a: "No. A snack with milk or peanut butter is an easy way to add energy." },
    ],
    videos: [
      { id: "V-Tw9saj63w", note: "Gaining weight in a healthy way, in Amharic." },
      { id: "Bj_LahW_y6o", note: "A UC Davis professor teaches beginner strength training." },
      { id: "HiJ1uLuTNxo", note: "Progressive overload in five minutes." },
    ],
  },
};

/** Whole-body routine that needs a floor, a chair and a backpack. */
export const ROUTINE: { move: string; works: string; easier: string; harder: string }[] = [
  { move: "Squat", works: "Thighs, hips", easier: "Sit to a chair and stand", harder: "Hold a full backpack" },
  { move: "Push-up", works: "Chest, shoulders, arms", easier: "Hands on a wall or table", harder: "Feet on a chair" },
  { move: "Backpack row", works: "Back, biceps", easier: "Lighter bag", harder: "Heavier bag, slower" },
  { move: "Glute bridge", works: "Hips, back of thighs", easier: "Shorter hold", harder: "One leg at a time" },
  { move: "Lunge", works: "Legs, balance", easier: "Hold a wall", harder: "Carry bottles of water" },
  { move: "Plank", works: "Belly, back", easier: "On the knees", harder: "Longer, up to a minute" },
];

/** MET values from the 2024 Compendium of Physical Activities. */
export const ACTIVITIES: { name: string; met: number }[] = [
  { name: "Bodyweight strength, easy", met: 3 },
  { name: "Walking, moderate", met: 3.8 },
  { name: "Walking, brisk", met: 4.8 },
  { name: "Walking up gentle hills", met: 5.3 },
  { name: "Bodyweight circuit", met: 6 },
  { name: "Jogging", met: 7.5 },
  { name: "Folk dancing, vigorous", met: 9.8 },
  { name: "Skipping rope", met: 11 },
];

export const DORM: {
  setups: { name: string; meals: { goal: Goal | "both"; name: string; items: Item[] }[] }[];
  shop: { name: string; list: string }[];
  cafe: string[];
  safety: Cited[];
  faq: Faq[];
} = {
  setups: [
    {
      name: "Nothing but a knife",
      meals: [
        { goal: "both", name: "Bread, avocado and tomato", items: [["bread-whole", 60], ["avocado", 100], ["tomato", 123]] },
        { goal: "lose", name: "Tuna salad with bread", items: [["tuna", 85.5], ["tomato", 123], ["onion", 35], ["lettuce", 72], ["bread-whole", 30]] },
        { goal: "lose", name: "Boiled eggs bought today, carrot, orange", items: [["egg", 100], ["carrot", 72], ["orange", 131]] },
        { goal: "gain", name: "Peanut butter and banana sandwich", items: [["bread-whole", 90], ["peanut-butter", 48], ["banana", 118]] },
        { goal: "gain", name: "Beso with milk powder and dates", items: [["beso", 55.5], ["milk-powder", 32], ["dates", 35]] },
      ],
    },
    {
      name: "A kettle",
      meals: [
        { goal: "lose", name: "Oats with milk powder and papaya", items: [["oats", 40.5], ["milk-powder", 16], ["papaya", 145]] },
        { goal: "gain", name: "Oats with peanut butter, milk powder and banana", items: [["oats", 61], ["milk-powder", 32], ["peanut-butter", 32], ["banana", 118]] },
        { goal: "both", name: "Noodles made better: half the seasoning, tuna and carrot", items: [["noodles", 80], ["tuna", 85.5], ["carrot", 72]] },
      ],
    },
    {
      name: "A shared kitchen or hotplate",
      meals: [
        { goal: "lose", name: "Egg and vegetable firfir", items: [["egg", 100], ["injera", 75], ["tomato", 123], ["pepper", 74], ["onion", 35], ["oil", 4.5]] },
        { goal: "both", name: "One-pot shiro with injera", items: [["shiro", 46], ["injera", 150], ["tomato", 123], ["onion", 35], ["oil", 9]] },
        { goal: "gain", name: "Pasta with lentils and egg", items: [["pasta", 279], ["lentils", 99], ["egg", 50], ["tomato", 123], ["oil", 13.5]] },
      ],
    },
  ],
  shop: [
    { name: "Keeps for weeks", list: "Beso, kolo, oats, shiro flour, lentils, peanuts, peanut butter, telba, milk powder, tinned fish" },
    { name: "Keeps for days", list: "Bread, eggs, carrots, onions, cabbage, oranges, potatoes" },
    { name: "Buy for today or tomorrow", list: "Banana, avocado, tomato, papaya, boiled eggs, yoghurt" },
  ],
  cafe: [
    "Ask for more wot and less injera to lose, and more of both to gain.",
    "Choose misir, shiro, ful, egg or tibs over plain pasta or bread with tea.",
    "Carry your own fruit or carrot, since vegetables are what cafés lack.",
    "Tea and coffee an hour after the meal, with one sugar.",
    "Share one soft drink, or drink water.",
  ],
  safety: [
    { text: "No fridge? Cooked food, milk and opened tins last two hours at room temperature, then throw them out.", s: ["who-fivekeys"] },
    { text: "Made-up milk powder and beso with milk are drunk at once, not stored." },
    { text: "Check your dorm's rules. Don't leave a hotplate or kettle alone, and don't boil food inside a kettle." },
    { text: "Keep dry food in closed containers, off the floor." },
  ],
  faq: [
    { q: "What is the cheapest protein?", a: "Usually legumes: shiro flour, lentils, ful and peanuts. Then eggs. Compare the price of 20 g of protein, not of the packet." },
    { q: "What should I eat before an exam?", a: "A meal you know, two or three hours before: injera with shiro, or oats and banana. Water, and your usual coffee, not double." },
    { q: "What helps when I study late?", a: "Yoghurt, fruit, kolo or a few peanuts. Stop coffee by late afternoon. Lost sleep costs more than the extra hour gives.", s: ["nhlbi-sleep"] },
    { q: "How do I exercise in a small room?", a: "The six-move routine needs two metres of floor. Do it three times through in about 25 minutes, and walk between classes." },
    { q: "I run out of money before month end. What do I do?", a: "Buy the dry foods for the whole month on day one. Beso, lentils, shiro, oats and peanuts will carry you. If you are going hungry, tell the student office." },
  ],
};
