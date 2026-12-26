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
    <span className="text-dye ml-1 text-[0.8em] font-semibold whitespace-nowrap">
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
