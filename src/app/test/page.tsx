import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { MixedTest } from "@/components/mixed-test";

export const metadata: Metadata = { title: "Mixed test" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <PageHead title="Mixed test">
        <p>Twenty questions drawn at random from the whole course. Coming back to old material is what makes it stick, so take one every couple of weeks.</p>
      </PageHead>
      <MixedTest />
    </div>
  );
}
