import { Plus } from "lucide-react";

/** One question or idea that opens to its answer. Works without JavaScript. */
export function Disclosure({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-t">
      <summary className="flex min-h-14 list-none items-center gap-4 py-3.5 text-lg leading-snug font-medium [&::-webkit-details-marker]:hidden">
        <span className="flex-1">{title}</span>
        <Plus className="text-muted size-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} aria-hidden />
      </summary>
      <div className="text-soft max-w-[60ch] pb-5">{children}</div>
    </details>
  );
}
