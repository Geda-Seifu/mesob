import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24">
      <h1 className="text-4xl font-extrabold">This page isn&apos;t on the table</h1>
      <p className="mt-4 text-lg">The link may be old or mistyped.</p>
      <Link href="/" className="btn mt-8">Go to the course</Link>
    </div>
  );
}
