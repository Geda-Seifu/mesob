# Mesob

A free, step-by-step nutrition course taught through Ethiopian food. 46 lessons in eight stages, 240 answered questions, 171 videos, numbered references, a guide to losing or gaining weight (with menus, exercise and dorm meals), fact pages on diabetes, blood pressure and anaemia, 27 Ethiopian and international recipes with a lighter and a richer version, a table of 116 foods with their minerals, a world table (83 dishes from 12 countries, 12 diets compared, what is worth the money, eating out), a guide to the menstrual cycle, a plate checker and calculators. No accounts: progress stays in the browser.

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # static site in out/, ready for any static host
npm run check:content  # every citation and video must resolve
npm run check:content -- --links   # also asks every URL, video and PubMed record
```

## Change the course

- Lessons live in `src/content/stage-1.ts` to `stage-7.ts`, plus `women-men.ts`. The shape is in `types.ts`.
- Every factual claim should list source ids from `sources.ts`.
- Add a video's title, channel and length to `videos.json`, then use its id in a lesson.
- The weight guide and dorm meals are in `src/content/weight.ts`. Meals list food ids and grams, and the totals add themselves up.
- Food values are in `src/content/foods.json`, from USDA SR Legacy (`fdc` is the record number). Injera is estimated from teff flour.
- Food by country is in `src/content/countries.ts`: one portion per dish, with nutrition added up from its ingredients. Photos are in `public/photos/dishes`, credited in `dish-photos.json`.
- The world table is in `src/content/world.ts`: diets with their studies and a sample day, purchases, restaurants. Imported foods are in `world-foods.json`, apart from `foods.json` so the "best" rankings stay about food from an Ethiopian market.
- Condition facts are in `src/content/facts.ts`. They state findings and open questions only, and the checker refuses advice wording.
- Diseases are in `src/content/diseases.ts`, one line of cause and one of prevention each. The `ethiopia`, `rise` and `black` lines carry their own source and decide which filter shows the disease.
- Recipes are in `src/content/recipes.ts`, with raw ingredients in `ingredients.json`. A food's `unit` is its household measure, and the checker fails if the measure shown is far from the grams counted.
- Food groups and formulas are in `src/lib/nutrition.ts`.

## Limits

The lessons teach; they don't diagnose or treat. They were researched and written with AI help and have not been reviewed by a dietitian or doctor. Videos belong to their creators.

Made by [nezira.work](https://nezira.work).
