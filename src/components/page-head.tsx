export function PageHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="max-w-[60ch] pt-12 pb-10 sm:pt-16">
      <h1 className="title-lg">{title}</h1>
      <div className="text-soft mt-4 text-lg">{children}</div>
    </header>
  );
}
