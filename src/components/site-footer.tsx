import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <div className="text-soft mx-auto grid max-w-7xl gap-6 px-4 py-10 text-[0.95rem] sm:px-6 md:grid-cols-[2fr_1fr]">
        <p className="max-w-[65ch]">
          Mesob teaches nutrition. It doesn&apos;t diagnose or treat. If you are ill, pregnant, taking medicine or
          worried about a child, see a health professional. Your progress is stored only in this browser.
        </p>
        <nav aria-label="About the site" className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
          <Link className="link" href="/about">How the course was built</Link>
          <Link className="link" href="/capstone">Capstone projects</Link>
          <Link className="link" href="/sources">All sources</Link>
        </nav>
      </div>
    </footer>
  );
}
