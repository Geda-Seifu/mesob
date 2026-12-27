"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Entry = { href: string; title: string; am: string; section: string; text: string };

const normalise = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Ranks title hits above body hits; every typed word must appear somewhere. */
function rank(entries: Entry[], query: string) {
  const words = normalise(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .map((e) => {
      const head = normalise(`${e.section} ${e.title} ${e.am}`);
      const body = normalise(e.text);
      if (!words.every((w) => head.includes(w) || body.includes(w))) return null;
      return { e, score: words.reduce((n, w) => n + (head.includes(w) ? 5 : 1), 0) };
    })
    .filter((x) => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((x) => x.e);
}

export function SearchDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");

  const open = () => {
    if (ref.current?.open) return;
    ref.current?.showModal();
    // The lesson text is only downloaded when somebody actually searches.
    import("@/lib/search-index").then(
      (m) => {
        setFailed(false);
        setEntries(m.SEARCH_INDEX);
      },
      () => setFailed(true),
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = entries ? rank(entries, query) : [];

  return (
    <>
      <button type="button" onClick={open} className="row text-soft sm:bg-raised flex h-11 items-center gap-2.5 px-3 sm:mx-2 sm:h-9 sm:min-w-40">
        <Search className="size-[1.125rem]" strokeWidth={1.75} aria-hidden />
        <span className="sr-only sm:not-sr-only">Search</span>
        <kbd className="bg-card text-muted ml-auto hidden rounded-[5px] border px-1.5 font-sans text-xs leading-5 sm:block">Ctrl K</kbd>
      </button>
      <dialog
        ref={ref}
        aria-label="Search the course"
        className="bg-card text-ink m-0 mx-auto mt-[8dvh] w-[min(40rem,calc(100vw-2rem))] rounded-2xl p-0 shadow-[var(--shadow)]"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
      >
        <div className="p-4">
          <label className="sr-only" htmlFor="q">Search lessons, guides and foods</label>
          <input
            id="q"
            type="search"
            autoComplete="off"
            className="field-input"
            placeholder="Search: iron, fasting, blood type, teff"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="max-h-[60dvh] overflow-y-auto px-2 pb-3" aria-live="polite">
          {failed && <p className="px-3 pb-3">Search couldn&apos;t load. Check your connection and open it again.</p>}
          {query.trim() && entries && results.length === 0 && (
            <p className="text-soft px-3 pb-3">Nothing found for &ldquo;{query}&rdquo;. Try a single word.</p>
          )}
          <ul>
            {results.map((r) => (
              <li key={`${r.href}-${r.section}`}>
                <Link
                  href={r.href}
                  onClick={(e) => {
                    ref.current?.close();
                    // The router changes a hash silently; the browser tells the page, which opens the entry.
                    const [path, hash] = r.href.split("#");
                    if (!hash || location.pathname !== path) return;
                    e.preventDefault();
                    location.hash = hash;
                  }}
                  className="row focus-visible:bg-raised block px-3 py-2.5"
                >
                  <span className="font-medium">{r.section}</span>
                  {r.section !== r.title && <span className="text-soft"> in {r.title}</span>}
                  <span className="text-soft line-clamp-1 text-sm">{r.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
