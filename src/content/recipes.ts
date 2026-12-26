import type { Item } from "../lib/foods.ts";

/** Quantities replaced in the usual pot. An amount of 0 takes the ingredient out. */
export type Version = { text: string; set: Item[] };

export type Recipe = {
  slug: string;
  name: string;
  am: string;
  line: string;
  minutes: number;
  /** For the whole pot, which serves four. */
  items: Item[];
  steps: string[];
  lighter: Version;
  richer: Version;
  /** What to put beside it, for one person. */
  serve: Item[];
  tip: string;
  care?: string;
  video: { id: string; note: string };
};

export const SERVES = 4;

export const RECIPES: Recipe[] = [
  {
    slug: "shiro", name: "Shiro wot", am: "ሽሮ ወጥ", line: "Everyday protein from chickpea flour", minutes: 35,
    items: [["shiro", 180], ["onion", 210], ["tomato", 246], ["garlic", 15], ["berbere", 14], ["oil", 40], ["salt", 4]],
    steps: ["Cook the chopped onion without oil until soft and golden, about 10 minutes.", "Add the oil, garlic and berbere. Stir for 2 minutes with a splash of water.", "Add the chopped tomato and cook until it breaks down.", "Pour in 4 cups of water. When it boils, whisk in the shiro a little at a time.", "Simmer for 15 minutes, stirring, until thick."],
    lighter: { text: "Halve the oil", set: [["oil", 20]] },
    richer: { text: "Add 4 boiled eggs and a little more shiro", set: [["egg", 200], ["shiro", 220]] },
    serve: [["injera", 150], ["gomen", 150]],
    tip: "Thick shiro has more protein in every bite than thin shiro. If your powder is already spiced and salted, leave out the salt and berbere.",
    video: { id: "rh3Om9-o9tI", note: "A quick shiro, start to finish." },
  },
  {
    slug: "misir-wot", name: "Misir wot", am: "ምስር ወጥ", line: "Red lentils, rich in fibre, folate and iron", minutes: 45,
    items: [["lentils-red-raw", 250], ["onion", 280], ["garlic", 15], ["ginger", 12], ["tomato-paste", 32], ["berbere", 20], ["oil", 45], ["salt", 5]],
    steps: ["Rinse the lentils until the water is clear.", "Cook the onion without oil until golden, then add the oil, garlic and ginger.", "Stir in the berbere and tomato paste with a splash of water. Cook for 5 minutes.", "Add the lentils and 4 cups of hot water.", "Simmer for 20–25 minutes until soft. Salt at the end."],
    lighter: { text: "Use 1½ tablespoons of oil", set: [["oil", 20]] },
    richer: { text: "Use 350 g of lentils and 60 g of oil", set: [["lentils-red-raw", 350], ["oil", 60]] },
    serve: [["injera", 150], ["cabbage", 150]],
    tip: "Squeeze lemon on top or eat it with tomato salad. Vitamin C helps you absorb the iron.",
    video: { id: "8MZoVZuV4vE", note: "A Harlem restaurant cook shows the order of the steps, in English." },
  },
  {
    slug: "kik-alicha", name: "Kik alicha", am: "ክክ አልጫ", line: "Mild split peas, easy on the stomach", minutes: 50,
    items: [["split-peas-raw", 250], ["onion", 210], ["garlic", 12], ["ginger", 12], ["turmeric", 3], ["pepper", 74], ["oil", 40], ["salt", 4]],
    steps: ["Rinse the peas and soak them for 30 minutes if you can.", "Soften the onion in the oil, then add the garlic, ginger and turmeric.", "Add the peas and 4 cups of water.", "Simmer for 35–40 minutes until they begin to fall apart.", "Add the green pepper and salt for the last 5 minutes."],
    lighter: { text: "Use 1½ tablespoons of oil", set: [["oil", 20]] },
    richer: { text: "Use 330 g of peas and stir in 20 g of oil at the end", set: [["split-peas-raw", 330], ["oil", 60]] },
    serve: [["injera", 150], ["tomato", 123]],
    tip: "No berbere, so it suits children and anyone whose stomach dislikes chilli.",
    video: { id: "ouHQqUiY16A", note: "The dish in under five minutes." },
  },
  {
    slug: "azifa", name: "Azifa", am: "አዚፋ", line: "Cold lentil salad that keeps for lunch", minutes: 35,
    items: [["lentils-raw", 250], ["onion", 105], ["pepper", 74], ["tomato", 123], ["lemon", 61], ["oil", 30], ["salt", 4]],
    steps: ["Boil the lentils in plenty of water for 20–25 minutes, until soft but whole.", "Drain and let them cool. Mash about a third.", "Mix in the chopped onion, pepper and tomato.", "Dress with lemon juice, oil, salt and a little mustard if you have it."],
    lighter: { text: "Use 2 teaspoons of oil and more lemon", set: [["oil", 9], ["lemon", 92]] },
    richer: { text: "Add an avocado and 4 spoons of sesame", set: [["avocado", 200], ["sesame", 36]] },
    serve: [["bread-whole", 60]],
    tip: "Good for a lunch box. Keep it cold, or eat it within two hours.",
    video: { id: "pSEPSjz6XLk", note: "Azifa from a long-running Ethiopian cooking channel." },
  },
  {
    slug: "ful", name: "Ful", am: "ፉል", line: "A breakfast that lasts until lunch", minutes: 90,
    items: [["ful-raw", 300], ["onion", 105], ["tomato", 246], ["pepper", 74], ["garlic", 6], ["lemon", 31], ["oil", 40], ["salt", 4]],
    steps: ["Soak the beans overnight and throw away the water.", "Boil in fresh water for 60–75 minutes until soft.", "Mash half of them with some of the cooking water, the garlic and salt.", "Warm through, then top with the oil, lemon, tomato, onion and pepper."],
    lighter: { text: "Use 1½ tablespoons of oil", set: [["oil", 20]] },
    richer: { text: "Add 4 eggs and half a cup of yoghurt", set: [["egg", 200], ["ergo", 122]] },
    serve: [["bread-whole", 60]],
    tip: "Cook a big pot and freeze portions. Tinned beans work too: rinse them to remove salt.",
    care: "Never give fava beans to someone with G6PD deficiency (favism). They can destroy red blood cells.",
    video: { id: "k4MWpWRs_lU", note: "A home cook's special ful, in Amharic." },
  },
  {
    slug: "gomen", name: "Gomen", am: "ጎመን", line: "The most calcium of any vegetable here", minutes: 35,
    items: [["gomen-raw", 800], ["onion", 140], ["garlic", 18], ["ginger", 12], ["pepper", 74], ["oil", 30], ["salt", 4]],
    steps: ["Wash the leaves well, remove thick stems and chop.", "Soften the onion in the oil, then add the garlic and ginger.", "Add the gomen and half a cup of water. Cover.", "Cook for 15–20 minutes until tender. Add the pepper and salt at the end."],
    lighter: { text: "Use 1 tablespoon of oil", set: [["oil", 13.5]] },
    richer: { text: "Serve with 200 g of ayib and 10 g more oil", set: [["ayib", 200], ["oil", 40]] },
    serve: [["injera", 150], ["lentils", 150]],
    tip: "Keep the cooking water in the pot. Vitamin C and folate leave with it.",
    video: { id: "lQ3VLPF6E7o", note: "Collard greens the Ethiopian way, in English." },
  },
  {
    slug: "tikil-gomen", name: "Tikil gomen", am: "ጥቅል ጎመን", line: "Cabbage, carrot and potato in one pot", minutes: 40,
    items: [["cabbage-raw", 714], ["potato-raw", 426], ["carrot", 216], ["onion", 140], ["garlic", 12], ["ginger", 6], ["turmeric", 3], ["oil", 35], ["salt", 4]],
    steps: ["Soften the onion in the oil, then add the garlic, ginger and turmeric.", "Add the carrot and potato in thick pieces with half a cup of water. Cover for 10 minutes.", "Add the cabbage and salt. Cover again.", "Cook for 15 minutes, stirring twice, until soft but not mushy."],
    lighter: { text: "Use one potato and 1 tablespoon of oil", set: [["potato-raw", 213], ["oil", 13.5]] },
    richer: { text: "Use 4 potatoes and 10 g more oil", set: [["potato-raw", 852], ["oil", 45]] },
    serve: [["injera", 150], ["lentils", 150]],
    tip: "It has little protein, so always put a legume, egg or meat next to it.",
    video: { id: "Qfka9c4mwSY", note: "From an Ethiopian restaurant kitchen, in English." },
  },
  {
    slug: "fosolia", name: "Fosolia", am: "ፎሶሊያ", line: "Green beans and carrots, full of vitamin A", minutes: 35,
    items: [["fosolia-raw", 500], ["carrot", 288], ["onion", 140], ["garlic", 12], ["tomato-paste", 32], ["oil", 30], ["salt", 4]],
    steps: ["Trim the beans and cut the carrots to the same length.", "Soften the onion in the oil. Add the garlic and tomato paste.", "Add the carrots, beans and half a cup of water.", "Cover and cook for 15–20 minutes. Stop while they still have some bite."],
    lighter: { text: "Use 1 tablespoon of oil", set: [["oil", 13.5]] },
    richer: { text: "Add 2 potatoes and 10 g more oil", set: [["potato-raw", 426], ["oil", 40]] },
    serve: [["injera", 150], ["egg", 100]],
    tip: "The little oil matters: you need some fat to absorb the vitamin A in carrots.",
    video: { id: "WE0yzFhz3hc", note: "A slow, clear home lesson, in English." },
  },
  {
    slug: "egg-firfir", name: "Egg firfir", am: "የእንቁላል ፍርፍር", line: "Yesterday's injera becomes breakfast", minutes: 20,
    items: [["injera", 450], ["egg-raw", 400], ["onion", 140], ["tomato", 246], ["pepper", 74], ["berbere", 10], ["oil", 30], ["salt", 3]],
    steps: ["Soften the onion in the oil. Add the berbere with a splash of water.", "Add the tomato and pepper. Cook for 5 minutes.", "Pour in the beaten eggs and stir until fully set.", "Fold in the torn injera for 1 minute and serve."],
    lighter: { text: "Use one large injera, more tomato and 1 tablespoon of oil", set: [["injera", 300], ["tomato", 369], ["oil", 13.5]] },
    richer: { text: "Use 2 large injera and add an avocado", set: [["injera", 600], ["avocado", 200]] },
    serve: [["orange", 131]],
    tip: "Two eggs a person make this a protein meal. Without eggs it is mostly injera.",
    video: { id: "tTKAUs3iQOs", note: "A spicy egg version from a popular cooking channel." },
  },
  {
    slug: "doro-wot", name: "Doro wot", am: "ዶሮ ወጥ", line: "The holiday dish, with less fat than usual", minutes: 120,
    items: [["chicken-raw", 500], ["onion", 840], ["garlic", 24], ["ginger", 18], ["berbere", 34], ["oil", 30], ["kibbeh", 22.5], ["egg", 200], ["lemon", 31], ["salt", 4]],
    steps: ["Remove the skin and soak the chicken in lemon water for 15 minutes.", "Cook the finely chopped onion without oil, slowly, for 40 minutes until brown.", "Add the oil, garlic, ginger and berbere. Cook for 15 minutes with splashes of water.", "Add the chicken and a cup of water. Simmer for 35–40 minutes, until no pink is left.", "Add the kibbeh, salt and peeled boiled eggs for the last 10 minutes."],
    lighter: { text: "Use 1 teaspoon of kibbeh and 1½ tablespoons of oil", set: [["oil", 20], ["kibbeh", 4.5]] },
    richer: { text: "Use 700 g of chicken and 40 g of kibbeh", set: [["chicken-raw", 700], ["kibbeh", 40]] },
    serve: [["injera", 150], ["gomen", 100]],
    tip: "Slow onions carry the flavour, not the butter. That is where the time goes.",
    video: { id: "zi4AT6uYKUs", note: "Doro wot from start to finish, in English." },
  },
  {
    slug: "beef-tibs", name: "Beef tibs", am: "የበሬ ጥብስ", line: "Iron your body absorbs easily, and B12", minutes: 25,
    items: [["beef-raw", 500], ["onion", 280], ["tomato", 246], ["pepper", 148], ["garlic", 12], ["oil", 20], ["kibbeh", 9], ["salt", 4]],
    steps: ["Cut lean beef into small cubes and dry them.", "Heat a wide pan until very hot. Brown the beef in the oil, in two batches.", "Add the onion and garlic and cook for 5 minutes.", "Add the tomato, pepper, kibbeh and salt. Cook until the meat is done through."],
    lighter: { text: "Leave out the kibbeh, use 2 teaspoons of oil and double the pepper", set: [["kibbeh", 0], ["oil", 9], ["pepper", 296]] },
    richer: { text: "Use 650 g of beef and 25 g more fat", set: [["beef-raw", 650], ["oil", 30], ["kibbeh", 24]] },
    serve: [["injera", 150], ["lettuce", 72]],
    tip: "A small amount of meat cooked with vegetables goes further, for your health and your money.",
    video: { id: "iU3G37y-12M", note: "A short tibs with plenty of onion." },
  },
  {
    slug: "fish-wot", name: "Fish wot", am: "የዓሣ ወጥ", line: "Much protein for little energy", minutes: 40,
    items: [["fish-raw", 600], ["onion", 280], ["tomato", 369], ["garlic", 15], ["ginger", 6], ["berbere", 20], ["oil", 35], ["lemon", 31], ["salt", 4]],
    steps: ["Cut the fish into large pieces and rub with lemon and a little salt.", "Cook the onion until golden. Add the oil, garlic, ginger and berbere.", "Add the tomato and half a cup of water. Simmer for 15 minutes.", "Lay the fish in the sauce, cover, and cook for 8–10 minutes until it flakes. Don't stir."],
    lighter: { text: "Use 1 tablespoon of oil", set: [["oil", 13.5]] },
    richer: { text: "Add 3 potatoes and 10 g more oil", set: [["potato-raw", 639], ["oil", 45]] },
    serve: [["injera", 150], ["cabbage", 150]],
    tip: "Tilapia and catfish are low in mercury, so they are a good choice in pregnancy when well cooked.",
    video: { id: "-U0h77B7eds", note: "Fish stew step by step." },
  },
  {
    slug: "kinche", name: "Kinche", am: "ቅንጬ", line: "Cracked wheat for slow morning energy", minutes: 25,
    items: [["kinche-raw", 240], ["milk", 488], ["kibbeh", 18], ["salt", 3]],
    steps: ["Rinse the cracked wheat.", "Boil it in 3 cups of water for 12–15 minutes.", "Add the milk and simmer until creamy.", "Stir in the kibbeh and salt."],
    lighter: { text: "Use 1 teaspoon of kibbeh", set: [["kibbeh", 4.5]] },
    richer: { text: "Stir in milk powder and peanut butter", set: [["milk-powder", 64], ["peanut-butter", 64]] },
    serve: [["banana", 118]],
    tip: "For fasting days, use water and oil in place of milk and kibbeh, and add peanuts.",
    video: { id: "mGte0HJvQkU", note: "A three-minute kinche, in Amharic." },
  },
  {
    slug: "genfo", name: "Genfo", am: "ገንፎ", line: "Thick barley porridge that is easy to enrich", minutes: 25,
    items: [["beso", 320], ["kibbeh", 36], ["berbere", 7], ["ergo", 490], ["salt", 3]],
    steps: ["Boil 4 cups of water with the salt.", "Take out one cup. Pour in the barley flour and stir hard with a wooden spoon.", "Add the water back a little at a time until thick, smooth and shiny, about 15 minutes.", "Shape in a bowl. Put the kibbeh and berbere in the middle and the yoghurt around it."],
    lighter: { text: "Use 1 tablespoon of kibbeh and low-fat yoghurt", set: [["kibbeh", 13.5], ["ergo", 0], ["yoghurt-low", 490]] },
    richer: { text: "Stir in milk powder and peanut butter", set: [["milk-powder", 64], ["peanut-butter", 64]] },
    serve: [["papaya", 145]],
    tip: "The hole in the middle decides the calories. Measure the kibbeh with a teaspoon.",
    video: { id: "JKF-yNeZr6g", note: "The stirring technique, which is the hard part." },
  },
  {
    slug: "beso-drink", name: "Beso drink", am: "በሶ ብጥብጥ", line: "A dorm breakfast with no cooking", minutes: 5,
    items: [["beso", 148], ["milk", 976], ["banana", 236]],
    steps: ["Put the beso in a bottle with a little milk and shake until there are no lumps.", "Add the rest of the milk and the mashed banana.", "Shake again and drink at once."],
    lighter: { text: "Use half milk and half water", set: [["milk", 488]] },
    richer: { text: "Add peanut butter and milk powder", set: [["peanut-butter", 64], ["milk-powder", 64]] },
    serve: [["peanuts", 30]],
    tip: "For fasting days, mix it with water and add ground telba or sesame.",
    video: { id: "pxDp_KoFEcA", note: "Beso bitbit, the traditional way." },
  },
];
