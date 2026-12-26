/** Formulas behind the calculators. Kept pure so they can be tested. */

export const bmi = (kg: number, cm: number) => kg / (cm / 100) ** 2;

/** WHO adult cut-offs. */
export function bmiClass(value: number) {
  if (value < 18.5) return "Underweight";
  if (value < 25) return "Healthy range";
  if (value < 30) return "Overweight";
  return "Obesity";
}

/** Mifflin-St Jeor resting energy, kcal per day. */
export const restingEnergy = (sex: "female" | "male", kg: number, cm: number, age: number) =>
  10 * kg + 6.25 * cm - 5 * age + (sex === "male" ? 5 : -161);

export const ACTIVITY = [
  { id: "low", label: "Mostly sitting", factor: 1.4 },
  { id: "moderate", label: "On my feet part of the day, or regular exercise", factor: 1.7 },
  { id: "high", label: "Heavy physical work or hard daily training", factor: 2 },
] as const;

export const saltToSodiumMg = (grams: number) => grams * 400;

/** The six groups of the Ethiopian dietary guidelines. */
export const FOOD_GROUPS = [
  { id: "grain", name: "Cereals, roots and tubers", am: "እህልና ሥራ ሥር", foods: ["Injera", "Bread", "Kinche", "Genfo", "Kolo", "Rice or pasta", "Potato", "Sweet potato", "Kocho", "Maize"], animal: [] },
  { id: "legume", name: "Legumes", am: "ጥራጥሬ", foods: ["Shiro", "Misir wot", "Kik alicha", "Shimbra", "Ful", "Boiled beans"], animal: [] },
  { id: "nut", name: "Nuts and oilseeds", am: "ለውዝና የቅባት እህል", foods: ["Peanuts", "Telba", "Sesame (selit)", "Sunflower seeds (suf)", "Peanut butter"], animal: [] },
  { id: "animal", name: "Dairy, meat, fish and egg", am: "ወተት፣ ሥጋ፣ ዓሣ እና እንቁላል", foods: [], animal: ["Egg", "Milk", "Ergo (yoghurt)", "Ayib", "Doro wot", "Beef or lamb", "Fish"] },
  { id: "produce", name: "Fruits and vegetables", am: "አትክልትና ፍራፍሬ", foods: ["Gomen", "Tikil gomen", "Fosolia", "Carrot", "Tomato salad", "Beetroot", "Green pepper", "Banana", "Papaya", "Mango", "Orange", "Avocado"], animal: [] },
  { id: "fat", name: "Fats and oils", am: "ስብና ዘይት", foods: ["Cooking oil"], animal: ["Niter kibbeh or butter"] },
] as const;

export type GroupId = (typeof FOOD_GROUPS)[number]["id"];

export function groupsCovered(selected: ReadonlySet<string>): GroupId[] {
  return FOOD_GROUPS.filter((g) => [...g.foods, ...g.animal].some((f) => selected.has(f))).map((g) => g.id);
}

export type Goal = "lose" | "gain";

/**
 * A starting point for an adult, not a prescription. Losing takes 500 kcal off a day and
 * gaining adds 400, but a plan to lose never goes under resting energy. Protein is set on
 * the weight at BMI 25 when someone is above it, since fat tissue needs little.
 */
export function weightPlan(goal: Goal, kg: number, cm: number, rest: number, factor: number) {
  const maintain = rest * factor;
  const kcal = goal === "lose" ? Math.max(rest, maintain - 500) : maintain + 400;
  const reference = Math.min(kg, 25 * (cm / 100) ** 2);
  return { maintain, kcal, protein: [1.2 * reference, 1.6 * reference] as const };
}

/** Energy used, from metabolic equivalents: MET x 3.5 x kg / 200 per minute. */
export const activityKcal = (met: number, kg: number, minutes: number) => ((met * 3.5 * kg) / 200) * minutes;
