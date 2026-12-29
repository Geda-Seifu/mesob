/** Foods whose halal status depends on how they were made. Pork and alcohol aren't here, because the site has no dish with them. */
const CHECKS: [test: RegExp, text: string][] = [
  [/^(beef|chicken|steak|ribeye|mince|lamb|turkey|burger|stock)/, "buy halal meat"],
  [/parmesan|mozzarella|feta|cheddar|cream-cheese|melting-cheese|pizza/, "cheese may be set with animal rennet"],
  [/^whey/, "may come from cheese set with animal rennet"],
  [/yoghurt|sour-cream/, "yoghurt or sour cream may contain gelatine"],
  [/ice-cream/, "some ice cream contains gelatine"],
  [/soy-sauce|bean-paste|^miso|oyster-sauce/, "fermented sauce, may hold traces of alcohol"],
];

/** What to check in a dish or a food. `often` is what other cooks commonly put in it. */
export function halalChecks(ids: string[], often?: string) {
  const found = CHECKS.filter(([test]) => ids.some((id) => test.test(id))).map(([, text]) => text);
  return often ? [`some cooks use ${often}`, ...found] : found;
}
