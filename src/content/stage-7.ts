import type { Stage } from "./types";

export const practice: Stage = {
  id: "expert-practice",
  title: "Expert practice",
  am: "ሙያዊ ልምምድ",
  goal: "Read labels and claims, think at population level, and help another person change.",
  lessons: [
    {
      slug: "labels-supplements-myths",
      title: "Labels, supplements and myths",
      am: "መለያ፣ ማሟያዎች እና የተሳሳቱ እምነቶች",
      summary: "Read any label in a minute and judge any supplement.",
      hours: 3,
      why: "Shops and social media now sell nutrition faster than science can check it. With a label, a calculator and five questions, you are hard to fool.",
      model: [
        "The front of a packet is advertising. **The back is information.**",
        "Ingredients are listed by weight, so the first three tell you most of the story.",
        "A supplement fills a gap. If there is no gap, there is usually nothing to fill.",
      ],
      concepts: [
        { title: "Label in five steps", text: "1. Serving size. 2. Energy. 3. Sodium, sugar and saturated fat. 4. Fibre and protein. 5. First three ingredients. On US labels 5% of the daily value is low and 20% is high.", s: ["fda-label"] },
        { title: "Ultra-processed foods", text: "An umbrella review linked high intake with more heart disease, diabetes, depression and early death, though the certainty of most of the evidence was low. A tightly controlled trial showed people overeat on such diets.", s: ["upf-umbrella", "upf-trial"] },
        { title: "Supplements with a clear use", text: "Iron and folic acid in pregnancy, B12 for vegans and some older people, vitamin D when low, zinc in childhood diarrhoea, and any deficiency confirmed by a test.", s: ["who-ifa", "lpi-b12", "lpi-d", "who-diarrhoea"] },
        { title: "Five questions for any product", text: "What does it claim? Compared with what? In people like me? At this dose? Who profits?" },
        { title: "Common myths", text: "Lemon water doesn't melt fat. Detox drinks don't clean the liver. Eating after 6 pm isn't fattening by itself. Gluten-free isn't healthier for everyone. Natural doesn't mean safe." },
      ],
      ethiopia: [
        { text: "Ethiopian packaged foods may show little nutrition information. Compare ingredient lists, and look for the fortification mark and expiry date." },
        { text: "Imported powders, slimming teas and injections sold on Telegram may be fake or contain hidden drugs. Buy medicines and supplements only from licensed pharmacies." },
        { text: "Moringa (shiferaw), telba, tikur azmud and garlic are good foods. None replaces treatment for diabetes, blood pressure or cancer." },
      ],
      videos: [
        { id: "hzwnwLgmFOQ", note: "Reading a nutrition label." },
        { id: "qMCOXryzgDI", note: "Labels and carbohydrate, from Stanford." },
        { id: "h-QBbH4So-A", note: "BBC on the risks and benefits of vitamin pills." },
        { id: "tZV0JqAIofA", note: "The ultra-processed food trial explained. The channel sells a food app, so focus on the study." },
      ],
      practice: {
        title: "Supermarket field trip",
        steps: [
          "Photograph the labels of five packaged foods you or your family buy.",
          "For each, note sugar, salt and the first three ingredients per 100 g.",
          "Rank them, and find a better swap for the worst one.",
          "Take one supplement advert from Telegram and answer the five questions in writing.",
        ],
      },
      checklist: [
        "I can read a label in five steps",
        "I can compare products per 100 g",
        "I can name who really needs supplements",
        "I have written up one misleading advert",
      ],
      quiz: [
        { q: "Ingredients read: sugar, palm oil, wheat flour, cocoa. What is there most of?", options: ["Cocoa", "Wheat flour", "Sugar", "Palm oil"], answer: 2, why: "Ingredients are listed from most to least by weight." },
        { q: "To compare two packets fairly, use:", options: ["Per serving", "Per packet", "Per 100 g", "The front claim"], answer: 2, why: "Serving sizes differ between brands." },
        { q: "Who has a clear reason to take B12?", options: ["Anyone tired", "A long-term strict vegan", "Every athlete", "Everybody with type O blood"], answer: 1, why: "Plant foods don't naturally supply B12." },
      ],
    },
    {
      slug: "public-health-nutrition",
      title: "Public health and food security",
      am: "የኅብረተሰብ ጤና እና የምግብ ዋስትና",
      summary: "Think beyond the plate: prices, farms, policy and programmes.",
      hours: 4,
      why: "You can teach a mother about eggs all day, but if eggs cost a day's wage nothing changes. Experts look at the system around the plate as well as the person.",
      model: [
        "Ask \"why?\" three times. Why is this child stunted? Poor diet and illness. Why? Little money, unsafe water, a mother with no time. Why? Policy, markets, conflict, climate.",
        "**Nutrition-specific** actions work on diet directly. **Nutrition-sensitive** actions work through farming, water, schooling and income. You need both.",
      ],
      concepts: [
        { title: "Food security", text: "Four pillars: food is available, people can access it, they can use it well (safe water, health, cooking), and all of this is stable over time.", s: ["text-hawaii"] },
        { title: "The double burden", text: "Undernutrition and overweight in the same country, household or person. Obesity is now rising faster in low- and middle-income countries than in rich ones.", s: ["who-obesity", "who-malnutrition"] },
        { title: "Fortification", text: "Adding nutrients to foods most people buy. WHO encourages it where deficiency is common. Iodised salt is the best known success.", s: ["who-diet", "who-sodium"] },
        { title: "Policy tools", text: "Front-of-pack labels, limits on sodium, healthy food in public institutions, and mass campaigns are among WHO's recommended buys. WHO estimates each dollar spent on cutting sodium returns at least twelve.", s: ["who-sodium"] },
        { title: "Measuring programmes", text: "Know your indicators: stunting, wasting, minimum dietary diversity, anaemia, exclusive breastfeeding. Ask what would have happened without the programme.", s: ["et-dhs", "who-growth"] },
      ],
      ethiopia: [
        { text: "The **Seqota Declaration** is the government's commitment to end childhood stunting by 2030, working across health, farming, water and education.", s: ["et-seqota"] },
        { text: "A modelling study estimates that fortifying oil and wheat flour could cut the risk of inadequate micronutrient intake by 44%. The rural poor would still have gaps, because they buy less of these foods.", s: ["et-fortify"] },
        { text: "Tigray, Afar and Amhara had the highest stunting in the 2019 survey. Children in rural areas had 40% stunting against 26% in towns.", s: ["et-dhs"] },
        { text: "Enset, sorghum, anchote and wild greens are part of resilience. They stretch the menu when rain fails." },
      ],
      videos: [
        { id: "zN5QxUitACs", note: "FAO defines the double burden in a minute." },
        { id: "E3YDaqWWvu8", note: "What stunting really means." },
        { id: "t--7V4XynzU", note: "The Seqota Declaration, from one of its funding partners." },
        { id: "5y2NvYaSoYM", note: "An in-depth seminar on the double burden. For the committed." },
      ],
      practice: {
        title: "Map your neighbourhood's food",
        steps: [
          "Walk for 30 minutes and list every place that sells food and what it mostly sells.",
          "Price a six-group day for a family of five at the nearest market.",
          "Compare with a local daily wage.",
          "Write one page: the biggest barrier to healthy eating here, and one change that is realistic.",
        ],
      },
      checklist: [
        "I can explain the four pillars of food security",
        "I can separate nutrition-specific and nutrition-sensitive actions",
        "I can describe the Seqota Declaration",
        "I have priced a healthy day in my area",
      ],
      quiz: [
        { q: "Which is a nutrition-sensitive action?", options: ["Vitamin A capsules", "Breastfeeding counselling", "Clean water supply", "Therapeutic food"], answer: 2, why: "Water works on an underlying cause. The others act on nutrition directly." },
        { q: "Food is in the market but families can't afford it. Which pillar fails?", options: ["Availability", "Access", "Use", "Stability"], answer: 1, why: "Access covers having the means to get food." },
        { q: "Fortified flour may miss the rural poor because:", options: ["They dislike it", "They mill their own grain and buy little of it", "It is unsafe", "It tastes different"], answer: 1, why: "Fortification reaches only people who buy the industrial product." },
      ],
    },
    {
      slug: "counselling",
      title: "Helping people change",
      am: "የምክር ክህሎት",
      summary: "Hold a useful nutrition conversation that respects the other person.",
      hours: 4,
      why: "Facts rarely change eating. Trust, small steps and good questions do. This is the skill that turns your knowledge into something useful to others, and the last one before your capstone.",
      model: [
        "You are a guide on someone else's road. **They choose the destination.**",
        "Ask, listen, reflect, then offer. Most people do it backwards.",
        "Shrink the change until the answer to \"can you do this on a bad day?\" is yes.",
      ],
      concepts: [
        { title: "Motivational interviewing", text: "Open questions, affirming, reflecting and summarising, so the person voices their own reasons to change.", s: ["text-openstax"] },
        { title: "What the evidence says about it", text: "A 2022 meta-analysis found that adding motivational interviewing to weight programmes gave no clear extra weight loss. It is a respectful way to talk, and not a magic method.", s: ["mi-review"] },
        { title: "Stages of change", text: "Not thinking about it, thinking, preparing, acting, maintaining. Match your help to the stage. Advice to someone who isn't thinking about it only builds resistance.", s: ["text-openstax"] },
        { title: "Goals that work", text: "Specific, small, in the person's own words, with a date to check. \"I'll drink buna an hour after lunch on weekdays\" beats \"eat healthier\"." },
        { title: "Ethics and limits", text: "Keep things private. Say when you don't know. Declare what you sell. Refer illness, medicines, pregnancy problems, eating disorders and children who aren't growing.", s: ["text-openstax"] },
      ],
      ethiopia: [
        { text: "In many homes one person cooks, another pays and an elder decides. Invite the right people into the conversation." },
        { text: "Hospitality is love. Suggest ways to keep the love and change the dose: smaller gursha, water beside the soft drinks, a big salad on the feast table." },
        { text: "Use Amharic, Afaan Oromo or whichever language the person thinks in. Use their plate as the example, never a foreign one." },
      ],
      videos: [
        { id: "yfKapQH_Ue8", note: "Motivational interviewing for nutrition." },
        { id: "g7TG9J0E0eU", note: "A role play you can imitate." },
        { id: "Peg7kEE7rqE", note: "Writing up a case the way dietitians do." },
      ],
      practice: {
        title: "Three real conversations",
        steps: [
          "Ask a friend: \"What, if anything, would you like to change about how you eat?\" Then listen for five minutes without giving advice.",
          "Reflect what you heard and ask if you got it right.",
          "Help them set one small goal in their own words, and check in a week later.",
          "Do it with two more people. Write down what you would do differently.",
        ],
      },
      checklist: [
        "I can ask open questions and reflect",
        "I can match help to a person's stage",
        "I can write a small, specific goal",
        "I know when to refer and to whom",
        "I held three real conversations",
      ],
      quiz: [
        { q: "Which is an open question?", options: ["Do you eat vegetables?", "How do you feel about your meals these days?", "You know salt is bad, right?", "Did you eat breakfast?"], answer: 1, why: "Open questions invite a story. The others invite yes or no." },
        { q: "The best goal is:", options: ["Eat healthier", "Never eat sugar again", "One spoon of sugar in buna instead of two, starting Monday", "Lose weight fast"], answer: 2, why: "It is specific, small and easy to check." },
        { q: "A friend asks you to adjust their insulin. You:", options: ["Suggest half", "Tell them to stop", "Refer them to their clinician", "Search online for a dose"], answer: 2, why: "Medicine doses are outside nutrition advice. Refer." },
      ],
      care: "Finishing this course gives you strong knowledge. It isn't a licence. Diagnosing or treating patients requires accredited training and registration.",
    },
  ],
};
