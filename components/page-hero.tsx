import { BlurWords, Rise } from "@/components/motion";

export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-isolator">
      <div
        aria-hidden
        className="absolute inset-0 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:44px_44px] opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-36 md:pb-20 md:pt-44">
        <h1 className="text-[clamp(3rem,8vw,5.5rem)] font-bold">
          <BlurWords text={title} />
        </h1>
        {children && (
          <Rise delay={0.45} className="mt-5 max-w-[60ch] text-lg text-cable">
            {children}
          </Rise>
        )}
      </div>
    </section>
  );
}
