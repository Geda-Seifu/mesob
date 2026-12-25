"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { SearchDialog } from "./search-dialog";

const LINKS = [
  { href: "/plan", label: "Study plan" },
  { href: "/plate", label: "Plate checker" },
  { href: "/calculators", label: "Calculators" },
  { href: "/test", label: "Test" },
  { href: "/sources", label: "Sources" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // navigating closes the menu

  const links = LINKS.map((l) => (
    <Link
      key={l.href}
      href={l.href}
      aria-current={pathname === l.href ? "page" : undefined}
      className="rounded-md px-3 py-2.5 font-medium whitespace-nowrap aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 hover:bg-raised"
    >
      {l.label}
    </Link>
  ));

  return (
    <header className="bg-ground sticky top-0 z-30 border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:px-6">
        <Link href="/" className="mr-auto flex items-baseline gap-2 text-xl font-extrabold tracking-tight">
          Mesob <span lang="am" className="text-soft text-base font-semibold">ምሶብ</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center text-[0.95rem] lg:flex">
          {links}
        </nav>
        <SearchDialog />
        <button
          type="button"
          className="hover:bg-raised grid size-11 place-items-center rounded-md"
          onClick={() => {
            const dark = document.documentElement.classList.toggle("dark");
            try {
              localStorage.setItem("theme", dark ? "dark" : "light");
            } catch {}
          }}
        >
          <Sun className="hidden size-5 dark:block" aria-hidden />
          <Moon className="size-5 dark:hidden" aria-hidden />
          <span className="sr-only">Switch between light and dark</span>
        </button>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="hover:bg-raised grid size-11 place-items-center rounded-md lg:hidden"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          <span className="sr-only">Menu</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="flex flex-col border-t px-3 py-2 lg:hidden">
          {links}
        </nav>
      )}
    </header>
  );
}
