import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { StudyPlan } from "@/components/study-plan";
import { OUTLINE } from "@/lib/outline";

export const metadata: Metadata = { title: "Study plan" };

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <PageHead title="Study plan">
        <p>Choose a pace you can keep on a bad week. One lesson a week finishes in about one academic year.</p>
      </PageHead>
      <StudyPlan outline={OUTLINE} />
    </div>
  );
}
