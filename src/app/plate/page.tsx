import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { PlateChecker } from "@/components/plate-checker";

export const metadata: Metadata = { title: "Plate checker" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <PageHead title="Plate checker">
        <p>Tick what you ate. The flower follows the six food groups of Ethiopia’s dietary guidelines, for everyone over two years old.</p>
      </PageHead>
      <PlateChecker />
    </div>
  );
}
