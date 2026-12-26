import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { RecipeList } from "@/components/recipe-list";
import { RECIPES } from "@/content/recipes";
import { isFasting, perServing } from "@/lib/recipes";

export const metadata: Metadata = { title: "Recipes", description: "Ethiopian dishes with calories and protein per person, and a lighter and a richer version of each." };

export default function Page() {
  const rows = RECIPES.map(({ slug, name, am, line, minutes, items, ...r }) => {
    const s = perServing(items);
    return { slug, name, am, line, minutes, kcal: Math.round(s.kcal / 10) * 10, protein: Math.round(s.protein), fasting: isFasting({ slug, name, am, line, minutes, items, ...r }) };
  });
  return (
    <div className="wrap">
      <PageHead title="Recipes">
        <p>{RECIPES.length} everyday dishes, each with a lighter version for losing and a richer one for gaining. Numbers are for one person, without injera or bread.</p>
      </PageHead>
      <RecipeList rows={rows} />
    </div>
  );
}
