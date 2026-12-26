"use client";

import { useEffect, useState } from "react";

/** Contents list that marks the section being read. */
export function PageToc({ sections }: { sections: readonly (readonly [string, string])[] }) {
  const [active, setActive] = useState(sections[0][0]);
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-15% 0px -75% 0px" },
    );
    for (const [id] of sections) {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    }
    return () => seen.disconnect();
  }, [sections]);
  return (
    <ul className="border-l">
      {sections.map(([id, name]) => (
        <li key={id}>
          <a href={`#${id}`} aria-current={active === id ? "location" : undefined} className="text-muted hover:text-ink aria-[current=location]:border-leaf aria-[current=location]:text-ink -ml-px block border-l border-transparent py-1.5 pl-4 transition-colors">
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
