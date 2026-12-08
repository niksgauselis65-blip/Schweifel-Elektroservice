export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-line bg-isolator">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <h1 className="text-[clamp(2.75rem,7vw,4.75rem)] font-bold">{title}</h1>
        {children && <div className="mt-5 max-w-[60ch] text-lg text-cable">{children}</div>}
      </div>
    </section>
  );
}
