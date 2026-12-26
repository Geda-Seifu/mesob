# Mesob ምሶብ

A free, step-by-step nutrition course taught through Ethiopian food. 46 lessons in eight stages, 223 answered questions, 135 sorted videos, numbered references, a guide to the menstrual cycle, a plate checker and calculators. No accounts: progress stays in the browser.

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
- Food groups and formulas are in `src/lib/nutrition.ts`.

## Limits

The lessons teach; they don't diagnose or treat. They were researched and written with AI help and have not been reviewed by a dietitian or doctor. Videos belong to their creators.

Made by [nezira.work](https://nezira.work).
