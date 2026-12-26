"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAGES = [
  ["/weight", "Start here"],
  ["/weight/lose", "Lose"],
  ["/weight/gain", "Gain"],
  ["/weight/portions", "Portions"],
  ["/weight/dorm", "Dorm"],
];

export function WeightNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Weight guide" className="wrap flex flex-wrap gap-1 pt-6">
      {PAGES.map(([href, label]) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="row text-soft aria-[current=page]:bg-leaf-wash aria-[current=page]:text-ink flex min-h-11 items-center px-3.5 first:-ml-3.5 aria-[current=page]:first:ml-0">
          {label}
        </Link>
      ))}
    </nav>
  );
}
