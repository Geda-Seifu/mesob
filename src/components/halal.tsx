import Link from "next/link";

import { Cites } from "@/components/rich";
import type { SourceId } from "@/content/sources";
import { halalChecks } from "@/lib/halal";

export const HALAL_SOURCES: SourceId[] = ["rennet-review", "fermented-alcohol"];

/** Shows nothing when there is nothing to check. */
export function HalalCheck({ ids, often, className = "" }: { ids: string[]; often?: string; className?: string }) {
  const checks = halalChecks(ids, often);
  if (checks.length === 0) return null;
  const text = checks.join("; ");
  return (
    <span className={`text-[0.9375rem] ${className}`}>
      <span className="mr-1.5 inline-block rounded-md border border-current px-1.5 text-sm font-medium">Halal check</span>
      {text.charAt(0).toUpperCase() + text.slice(1)}
    </span>
  );
}

export function HalalNote({ order }: { order: SourceId[] }) {
  return (
    <div className="panel max-w-[65ch] p-6">
      <h2 className="text-xl">What &ldquo;Halal check&rdquo; means</h2>
      <p className="mt-2">Our versions use no pork and no wine or spirits. The label marks what still depends on the shop or the cook.</p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5">
        <li><b className="font-medium">Meat and stock:</b> halal only if the animal was slaughtered that way.</li>
        <li><b className="font-medium">Cheese:</b> some is set with rennet from an animal&apos;s stomach, some with microbial or plant enzymes.<Cites ids={["rennet-review"]} order={order} /> Look for &ldquo;microbial rennet&rdquo; or a halal mark.</li>
        <li><b className="font-medium">Soy sauce, miso and chilli pastes:</b> fermenting can leave a little alcohol. A test found some in 86% of 95 fermented foods.<Cites ids={["fermented-alcohol"]} order={order} /></li>
        <li><b className="font-medium">Yoghurt, sour cream and ice cream:</b> some brands thicken them with gelatine, which can come from pigs.</li>
      </ul>
      <p className="text-soft mt-3">Scholars differ on some of these. No label means we know of nothing to check, not that a food is certified.</p>
    </div>
  );
}

export function HalalLink() {
  return <Link href="/world#halal" className="link">What &ldquo;Halal check&rdquo; means</Link>;
}
