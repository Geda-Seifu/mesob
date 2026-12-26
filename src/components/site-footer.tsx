import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <div className="wrap text-soft grid gap-6 py-12 text-[0.9375rem] md:grid-cols-[2fr_1fr]">
        <p className="max-w-[65ch]">
          Mesob teaches nutrition. It doesn&apos;t diagnose or treat. If you are ill, pregnant, taking medicine or
          worried about a child, see a health professional.
          <span className="mt-3 block">Made by <a className="link text-ink font-medium" href="https://nezira.work" target="_blank" rel="noreferrer">nezira.work</a></span>
        </p>
        <nav aria-label="About the site" className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
          <Link className="link" href="/about">How the course was built</Link>
          <Link className="link" href="/sources">Sources</Link>
          <Link className="link" href="/sources#photographs">Photo credits</Link>
        </nav>
      </div>
    </footer>
  );
}
