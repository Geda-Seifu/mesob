import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { Calculators } from "@/components/calculators";

export const metadata: Metadata = { title: "Calculators" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <PageHead title="Calculators">
        <p>For healthy adults aged 18 and over who are not pregnant. These are estimates for learning. They do not diagnose.</p>
      </PageHead>
      <Calculators />
    </div>
  );
}
