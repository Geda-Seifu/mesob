import type { SourceId } from "@/content/sources";
import { SOURCES } from "@/content/sources";

/** Renders `**bold**` and nothing else. */
export function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

/** Small numbered links to this lesson's reference list. */
export function Cites({ ids, order }: { ids?: SourceId[]; order: SourceId[] }) {
  if (!ids?.length) return null;
  return (
    <span className="text-leaf ml-1 text-[0.8em] font-medium whitespace-nowrap">
      {ids.map((id) => {
        const n = order.indexOf(id) + 1;
        return (
          <a key={id} href={`#ref-${n}`} title={`${SOURCES[id].org}: ${SOURCES[id].title}`} aria-label={`Reference ${n}`} className="inline-block px-0.5 hover:underline">
            [{n}]
          </a>
        );
      })}
    </span>
  );
}

/** The numbered list that `Cites` points to. */
export function References({ ids }: { ids: SourceId[] }) {
  return (
    <ol className="text-soft marker:text-muted grid list-decimal gap-2.5 pl-7 text-[0.9375rem] leading-normal">
      {ids.map((id, i) => {
        const s = SOURCES[id];
        return (
          <li key={id} id={`ref-${i + 1}`} className="target:bg-leaf-wash rounded pl-1">
            <a className="link text-ink" href={s.url} target="_blank" rel="noreferrer">{s.title}</a>, {s.org}{"year" in s && `, ${s.year}`}
          </li>
        );
      })}
    </ol>
  );
}
