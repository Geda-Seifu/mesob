import type { SourceId } from "./sources";

/** The four phases, on a 28-day cycle. Real cycles run from 24 to 38 days. */
export const PHASES: { name: string; days: [number, number]; hormones: string; body: string; eat: string; move: string; s: SourceId[] }[] = [
  {
    name: "Period",
    days: [1, 5],
    hormones: "Oestrogen and progesterone are both low.",
    body: "Bleeding, perhaps cramps and tiredness. Iron leaves with the blood.",
    eat: "Lentils, lean meat or greens, with tomato, lemon or green pepper. Coffee an hour later.",
    move: "Anything you feel up to. Regular exercise may ease period pain. Performance may dip very slightly.",
    s: ["nwh-cycle", "lpi-iron", "tea-iron", "period-exercise", "mc-performance"],
  },
  {
    name: "Before ovulation",
    days: [6, 12],
    hormones: "Oestrogen climbs and rebuilds the womb lining.",
    body: "Many women feel at their best. Appetite tends to be lower.",
    eat: "Your normal plate. Keep rebuilding iron.",
    move: "A good time for hard sessions if you feel strong. It isn't proven to build more muscle.",
    s: ["text-anatomy", "mc-intake", "mc-strength"],
  },
  {
    name: "Ovulation",
    days: [13, 15],
    hormones: "Oestrogen peaks, LH surges and the egg is released.",
    body: "Clear, slippery mucus, sometimes a mild ache on one side. The fertile days are those just before and the day itself.",
    eat: "Nothing special. If you may become pregnant, take folic acid.",
    move: "Train as planned.",
    s: ["text-anatomy", "nwh-cycle", "who-ifa"],
  },
  {
    name: "After ovulation",
    days: [16, 28],
    hormones: "Progesterone leads, then both fall and the next period starts.",
    body: "Slightly warmer. Bloating, cravings or low mood may come in the last days.",
    eat: "Being hungrier is normal, about 168 kcal a day on average. Add a real snack. Less salt and caffeine may ease PMS.",
    move: "Same plan. Rest longer in the heat. Walking and steady exercise help mood.",
    s: ["text-anatomy", "mc-intake", "nwh-pms", "mc-strength"],
  },
];
