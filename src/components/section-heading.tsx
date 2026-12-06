export function SectionHeading({ title, intro, id }: { title: string; intro?: string; id?: string }) {
  return (
    <div className="mb-12 grid grid-cols-1 gap-4 md:mb-16 md:grid-cols-[1.2fr_1fr] md:items-end">
      <h2 id={id} className="min-w-0 break-words font-display text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.035em] min-[390px]:text-5xl sm:text-6xl md:text-7xl">
        {title}
      </h2>
      {intro && <p className="max-w-md text-base leading-relaxed text-muted md:justify-self-end md:text-lg">{intro}</p>}
    </div>
  );
}
