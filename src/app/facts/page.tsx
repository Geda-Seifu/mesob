import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHead } from "@/components/page-head";
import { CONDITIONS } from "@/content/facts";

export const metadata: Metadata = { title: "Condition facts", description: "Diabetes, high blood pressure and anaemia: definitions, numbers, study results and open research questions." };

export default function Page() {
  return (
    <div className="wrap">
      <PageHead title="Condition facts">
        <p>What is known, how it was found, and what is still open to study. These pages state facts and give no advice.</p>
      </PageHead>
      <ul className="max-w-4xl border-b">
        {CONDITIONS.map((c) => (
          <li key={c.slug} className="border-t">
            <Link href={`/facts/${c.slug}`} className="row -mx-3 flex items-center gap-4 px-3 py-5">
              <span className="flex-1">
                <span className="block text-lg font-medium">{c.title} <span lang="am" className="text-muted ml-1 text-base font-normal">{c.am}</span></span>
                <span className="text-soft">{c.studied.length} study results, {c.open.length} open questions</span>
              </span>
              <ArrowRight className="text-muted size-[1.125rem] shrink-0" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
