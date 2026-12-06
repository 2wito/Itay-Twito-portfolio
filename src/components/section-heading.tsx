export function SectionHeading({ title, intro, id }: { title: string; intro?: string; id?: string }) {
  return (
    <div className="mb-12 grid grid-cols-1 gap-4 md:mb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end">
      <h2 id={id} className="min-w-0 font-display text-[clamp(1.85rem,10vw,3rem)] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      {intro && <p className="max-w-md text-base leading-relaxed text-muted lg:justify-self-end md:text-lg">{intro}</p>}
    </div>
  );
}
