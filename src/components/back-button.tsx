"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Entry = { index: number; url: string | null };
type History = { currentEntry: Entry | null; entries(): Entry[] };

/** True when the page before this one in the tab is the list this button names. */
function cameFrom(path: string) {
  const nav = (window as unknown as { navigation?: History }).navigation;
  const url = nav?.currentEntry && nav.entries()[nav.currentEntry.index - 1]?.url;
  return !!url && new URL(url).origin === location.origin && new URL(url).pathname.replace(/(.)\/$/, "$1") === path;
}

/** Goes back to the list, at the place the reader left it. Anyone who arrived another way gets a normal link to it. */
export function BackButton({ href, children }: { href: string; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      className="btn btn-quiet"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || !cameFrom(href.split("#")[0])) return;
        e.preventDefault();
        router.back();
      }}
    >
      <ArrowLeft className="size-[1.125rem] shrink-0" aria-hidden /> {children}
    </Link>
  );
}
