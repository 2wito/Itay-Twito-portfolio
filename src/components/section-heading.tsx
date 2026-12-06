export function SectionHeading({ title, intro, id }: { title: string; intro?: string; id?: string }) {
  return (
    <div className="mb-12 grid gap-4 md:mb-16 md:grid-cols-[1.2fr_1fr] md:items-end">
      <h2 id={id} className="font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-6xl md:text-7xl">
        {title}
      </h2>
      {intro && <p className="max-w-md text-base leading-relaxed text-muted md:justify-self-end md:text-lg">{intro}</p>}
    </div>
  );
}
