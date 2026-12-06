"use client";

import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaSpotify } from "react-icons/fa6";
import { favoriteAlbums, favoriteBooks, favoriteMovies, personalIntro, type Favorite } from "@/data/personal";

const ease = [0.16, 1, 0.3, 1] as const;

function Caption({ item, rank }: { item: Favorite; rank: number }) {
  return (
    <div className="mt-4 grid grid-cols-[1.5rem_1fr] gap-1.5">
      <span className="font-display text-lg font-bold leading-6 tabular-nums text-cyan">{rank}</span>
      <div className="min-w-0">
        <p className="break-words text-sm font-medium leading-snug" dir={item.rtl ? "rtl" : undefined} lang={item.rtl ? "he" : undefined}>
          {item.title}
        </p>
        {item.by && <p className="mt-0.5 text-xs text-muted">{item.by}</p>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/*  Books: 3D cover that turns toward you on hover                  */
/* ---------------------------------------------------------------- */

function Book({ item, rank, index }: { item: Favorite; rank: number; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40, rotate: -4 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease, delay: index * 0.09 }}
      className="group"
    >
      <div className="book-scene">
        <div className="book" style={{ "--spine": item.color ?? "#334155" } as React.CSSProperties}>
          <div className="book-cover">
            {item.cover ? (
              <Image src={item.cover} alt={`Cover of ${item.title}`} fill sizes="(min-width: 768px) 18vw, 45vw" className="object-cover" />
            ) : (
              <div
                className="flex size-full flex-col justify-between p-4 text-white"
                style={{ background: `linear-gradient(160deg, ${item.color ?? "#334155"}, #09090b)` }}
              >
                <span className="h-px w-10 bg-white/50" aria-hidden />
                <span
                  className="font-display text-xl font-bold leading-tight"
                  dir={item.rtl ? "rtl" : undefined}
                  lang={item.rtl ? "he" : undefined}
                >
                  {item.title}
                </span>
                <span className="h-px w-10 self-end bg-white/50" aria-hidden />
              </div>
            )}
            <span className="book-shine" aria-hidden />
          </div>
        </div>
      </div>
      <Caption item={item} rank={rank} />
    </motion.li>
  );
}

/* ---------------------------------------------------------------- */
/*  Albums: sleeve with a vinyl that slides out and spins on hover  */
/* ---------------------------------------------------------------- */

function Equalizer() {
  return (
    <span className="eq" aria-hidden>
      <span />
      <span />
      <span />
    </span>
  );
}

function Album({
  item,
  rank,
  index,
  playing,
  onToggle,
}: {
  item: Favorite;
  rank: number;
  index: number;
  playing: boolean;
  onToggle: () => void;
}) {
  const label = item.preview
    ? `${playing ? "Stop" : "Play"} ${item.previewTitle} from ${item.title} by ${item.by}`
    : `Open ${item.title} by ${item.by} on Spotify`;
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease, delay: index * 0.09 }}
      className="group"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={item.preview ? playing : undefined}
        aria-label={label}
        title={label}
        className={`record block w-full cursor-pointer ${playing ? "is-playing" : ""}`}
      >
        <span className="vinyl" aria-hidden>
          {item.cover && (
            <span className="vinyl-label">
              <Image src={item.cover} alt="" fill sizes="80px" className="object-cover" />
            </span>
          )}
        </span>
        <span className="sleeve">
          {item.cover && <Image src={item.cover} alt="" fill sizes="(min-width: 768px) 18vw, 45vw" className="object-cover" />}
          <span className="play-badge" aria-hidden>
            {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
          </span>
        </span>
      </button>
      <Caption item={item} rank={rank} />
      <div className="ml-[1.875rem] mt-0.5 flex flex-wrap items-center gap-x-3 text-xs">
        {playing && item.previewTitle && (
          <span className="inline-flex items-center gap-1.5 text-cyan">
            <Equalizer /> {item.previewTitle}
          </span>
        )}
        {item.spotify && (
          <a
            href={item.spotify}
            target="_blank"
            rel="noreferrer"
            className="-mx-1 inline-flex min-h-10 items-center gap-1 px-1 text-muted transition-colors hover:text-[#1DB954]"
          >
            <FaSpotify className="size-3.5" aria-hidden /> Spotify
          </a>
        )}
      </div>
    </motion.li>
  );
}

/** One shared <audio> for every record, so only one plays at a time. */
function AlbumShelf({ albums }: { albums: Favorite[] }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  function stop() {
    audioRef.current?.pause();
    setPlaying(null);
  }

  function toggle(item: Favorite) {
    if (playing === item.title) return stop();
    if (!item.preview) {
      if (item.spotify) window.open(item.spotify, "_blank", "noopener");
      return;
    }
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.addEventListener("ended", () => setPlaying(null));
    }
    const audio = audioRef.current;
    audio.pause();
    audio.src = item.preview;
    audio.volume = 0.8;
    setPlaying(item.title);
    audio.play().catch(() => {
      // can't play here (blocked or unsupported): send them to Spotify instead
      setPlaying(null);
      if (item.spotify) window.open(item.spotify, "_blank", "noopener");
    });
  }

  return (
    <>
      {albums.map((a, i) => (
        <Album key={a.title} item={a} rank={i + 1} index={i} playing={playing === a.title} onToggle={() => toggle(a)} />
      ))}
    </>
  );
}

/* ---------------------------------------------------------------- */
/*  Movies: poster in a film strip that rolls on hover              */
/* ---------------------------------------------------------------- */

function Poster({ item, rank, index }: { item: Favorite; rank: number; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease, delay: index * 0.09 }}
      className="group"
    >
      <div className="film" tabIndex={0} aria-label={`${item.title}, ${item.by}`}>
        <div className="film-frame">
          {item.cover && (
            <Image src={item.cover} alt={`Poster for ${item.title}`} fill sizes="(min-width: 768px) 18vw, 45vw" className="object-cover" />
          )}
          <span className="book-shine" aria-hidden />
        </div>
      </div>
      <Caption item={item} rank={rank} />
    </motion.li>
  );
}

function Shelf({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="mt-14 first:mt-0">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-display text-2xl font-bold tracking-tight">{title}</h3>
        {note && <p className="text-sm text-muted">{note}</p>}
      </div>
      <ol className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-5">{children}</ol>
    </div>
  );
}

/** Personal favorites. Renders nothing until src/data/personal.ts has items. */
export function Personal() {
  if (!favoriteBooks.length && !favoriteAlbums.length && !favoriteMovies.length) return null;

  return (
    <section aria-labelledby="personal-title" id="personal" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-28">
      <div className="mb-14 grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <h2 id="personal-title" className="min-w-0 font-display text-[clamp(1.85rem,10vw,3rem)] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
          Off the clock
        </h2>
        <p className="max-w-md text-base leading-relaxed text-muted lg:justify-self-end md:text-lg">{personalIntro}</p>
      </div>

      {favoriteBooks.length > 0 && (
        <Shelf title="Top 5 books">
          {favoriteBooks.slice(0, 5).map((b, i) => (
            <Book key={b.title} item={b} rank={i + 1} index={i} />
          ))}
        </Shelf>
      )}

      {favoriteAlbums.length > 0 && (
        <Shelf title="Top 5 albums" note="Tap a record to hear its best-known song.">
          <AlbumShelf albums={favoriteAlbums.slice(0, 5)} />
        </Shelf>
      )}

      {favoriteMovies.length > 0 && (
        <Shelf title="Top 5 movies">
          {favoriteMovies.slice(0, 5).map((m, i) => (
            <Poster key={m.title} item={m} rank={i + 1} index={i} />
          ))}
        </Shelf>
      )}
    </section>
  );
}
