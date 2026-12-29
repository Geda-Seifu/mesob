"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAGES = [
  ["/world", "Countries and diets"],
  ["/world/worth-it", "Worth the money?"],
  ["/world/eating-out", "Eating out"],
];

export function WorldNav() {
  const pathname = usePathname();
  const here = PAGES.slice(1).find(([href]) => pathname === href)?.[0] ?? "/world";
  return (
    <nav aria-label="World table" className="wrap flex flex-wrap gap-1 pt-6">
      {PAGES.map(([href, label]) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : here === href ? "true" : undefined} className="row text-soft aria-[current]:bg-leaf-wash aria-[current]:text-ink flex min-h-11 items-center px-3.5 first:-ml-3.5 aria-[current]:first:ml-0">
          {label}
        </Link>
      ))}
    </nav>
  );
}
