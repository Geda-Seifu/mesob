import type { PhotoId } from "@/components/photo";

const STAGE: PhotoId[] = ["combo", "stall", "fasting", "basket", "run", "chickpeas", "harvest"];

/** Lessons with a photograph of their own subject. The rest use their stage's. */
const LESSON: Record<string, PhotoId> = {
  protein: "chickpeas",
  "ethiopian-food-guide": "table",
  "teff-and-injera": "harvest",
  "wot-legumes-vegetables": "combo",
  "food-safety": "platter",
  "weight-management": "fasting",
  "sleep-stress-appetite": "table",
  "blood-types": "stall",
  "gut-and-kidney": "combo",
  "heart-blood-pressure": "stall",
  "labels-supplements-myths": "stall",
};

export const stagePhoto = (stageIndex: number): PhotoId => STAGE[stageIndex] ?? "table";
export const lessonPhoto = (slug: string, stageIndex: number): PhotoId => LESSON[slug] ?? stagePhoto(stageIndex);
