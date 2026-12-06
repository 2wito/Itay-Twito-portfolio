import { BookOpen, Clapperboard, Disc3 } from "lucide-react";
import { favoriteAlbums, favoriteBooks, favoriteMovies, personalIntro, type Favorite } from "@/data/personal";

const lists = [
  { id: "books", label: "Books", icon: BookOpen, items: favoriteBooks },
  { id: "albums", label: "Albums", icon: Disc3, items: favoriteAlbums },
  { id: "movies", label: "Movies", icon: Clapperboard, items: favoriteMovies },
];

function List({ label, icon: Icon, items }: { label: string; icon: typeof BookOpen; items: Favorite[] }) {
  return (
    <div className="rounded-3xl border border-line bg-surface/80 p-6 backdrop-blur-sm dark:bg-surface/50">
      <h3 className="flex items-center gap-2.5 font-display text-xl font-bold">
        <span className="grid size-9 place-items-center rounded-xl bg-indigo/15 text-indigo">
          <Icon className="size-[18px]" aria-hidden />
        </span>
        Top 5 {label.toLowerCase()}
      </h3>
      <ol className="mt-5 space-y-3">
        {items.slice(0, 5).map((f, i) => (
          <li key={f.title} className="grid grid-cols-[1.75rem_1fr] items-baseline gap-2">
            <span className="font-display text-lg font-bold tabular-nums text-cyan">{i + 1}</span>
            <span>
              <span className="font-medium">{f.title}</span>
              {f.by && <span className="block text-sm text-muted">{f.by}</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Personal favorites. Renders nothing until src/data/personal.ts has items. */
export function Personal() {
  const filled = lists.filter((l) => l.items.length > 0);
  if (filled.length === 0) return null;

  return (
    <section aria-labelledby="personal-title" id="personal" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-28">
      <div className="mb-12 grid gap-4 md:grid-cols-[1.2fr_1fr] md:items-end">
        <h2 id="personal-title" className="font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-6xl">
          Off the clock
        </h2>
        <p className="max-w-md text-base leading-relaxed text-muted md:justify-self-end md:text-lg">{personalIntro}</p>
      </div>
      <div className={`grid gap-5 ${filled.length === 3 ? "md:grid-cols-3" : filled.length === 2 ? "md:grid-cols-2" : ""}`}>
        {filled.map((l) => (
          <List key={l.id} label={l.label} icon={l.icon} items={l.items} />
        ))}
      </div>
    </section>
  );
}
