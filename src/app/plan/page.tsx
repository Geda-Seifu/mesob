import type { Metadata } from "next";

import { PageHead } from "@/components/page-head";
import { StudyPlan } from "@/components/study-plan";
import { OUTLINE } from "@/lib/outline";

export const metadata: Metadata = { title: "Study plan" };

export default function Page() {
  return (
    <div className="wrap">
      <PageHead title="Study plan">
        <p>Choose a pace you can keep on a bad week. One lesson a week finishes in about one academic year.</p>
      </PageHead>
      <StudyPlan outline={OUTLINE} />
    </div>
  );
}
