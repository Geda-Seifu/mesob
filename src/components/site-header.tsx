"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Flower } from "./flower";
import { SearchDialog } from "./search-dialog";

const LINKS = [
  { href: "/course", label: "Course" },
  { href: "/weight", label: "Weight guide" },
  { href: "/recipes", label: "Recipes" },
  { href: "/foods", label: "Foods" },
  { href: "/diseases", label: "Diseases" },
  { href: "/plate", label: "Plate checker" },
  { href: "/calculators", label: "Calculators" },
  { href: "/plan", label: "Study plan" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // navigating closes the menu

  const links = LINKS.map((l) => (
    <Link
      key={l.href}
      href={l.href}
      aria-current={pathname === l.href ? "page" : pathname.startsWith(`${l.href}/`) ? "true" : undefined}
      className="row text-soft hover:text-ink aria-[current]:text-ink aria-[current]:bg-raised flex min-h-11 items-center px-3 whitespace-nowrap xl:min-h-9"
    >
      {l.label}
    </Link>
  ));

  return (
    <header className="bg-ground sticky top-0 z-30 border-b">
      <div className="wrap flex h-16 items-center gap-1">
        <Link href="/" className="mr-auto flex min-h-11 items-center gap-2.5 text-lg font-semibold">
          <Flower filled={Array(6).fill(true)} className="size-7" />
          Mesob <span lang="am" className="text-muted text-base font-normal">ምሶብ</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 text-[0.9375rem] xl:flex">
          {links}
        </nav>
        <SearchDialog />
        <button
          type="button"
          className="row text-soft grid size-11 place-items-center"
          onClick={() => {
            const dark = document.documentElement.classList.toggle("dark");
            try {
              localStorage.setItem("theme", dark ? "dark" : "light");
            } catch {}
          }}
        >
          <Sun className="hidden size-[1.125rem] dark:block" aria-hidden />
          <Moon className="size-[1.125rem] dark:hidden" aria-hidden />
          <span className="sr-only">Switch between light and dark</span>
        </button>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="row text-soft grid size-11 place-items-center xl:hidden"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? <X className="size-[1.125rem]" aria-hidden /> : <Menu className="size-[1.125rem]" aria-hidden />}
          <span className="sr-only">Menu</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="flex flex-col border-t px-3 py-2 xl:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
