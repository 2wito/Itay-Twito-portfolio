import { ArrowDown, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroSpotlight } from "./hero-spotlight";

/**
 * Server-rendered hero. The entrance is pure CSS (see .rise / .fade-up in
 * globals.css), so text paints before any JavaScript loads.
 */
function SplitWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
      {word.split("").map((ch, i) => (
        <span key={i} className="rise inline-block" style={{ animationDelay: `${delay + i * 0.035}s` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Fluid mesh background */}
      <div className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_70%,transparent)]" aria-hidden>
        <div className="blob blob-a left-[5%] top-[0%] size-[24vmax]" />
        <div className="blob blob-b right-[0%] top-[20%] size-[22vmax]" />
        <div className="blob blob-c bottom-[-10%] left-[35%] size-[20vmax]" />
        <div className="absolute inset-0 bg-bg/45" />
        <div className="grid-lines absolute inset-0" />
        <HeroSpotlight />
        <div className="grain absolute inset-0" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-10 pt-32 sm:px-8 md:pb-14">
        <p
          className="fade-up mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-glass px-3.5 py-1.5 text-sm"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {profile.status}
        </p>

        <h1 className="font-display text-[clamp(3.6rem,19vw,13.5rem)] font-extrabold leading-[0.86] tracking-[-0.045em]">
          <span className="sr-only">{profile.name}</span>
          <SplitWord word={profile.firstName} delay={0.15} />
          <br />
          {/* The gradient sits on the animated element itself: background-clip:text
              doesn't reach into separately animated child letters. */}
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
            <span className="rise text-gradient inline-block" style={{ animationDelay: "0.4s" }}>
              {profile.lastName}
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-xl">
            <p className="text-xl font-medium leading-snug sm:text-2xl">
              {profile.title}. {profile.degree}.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{profile.tagline}</p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="size-4" aria-hidden /> {profile.location}
            </p>
          </div>

          <div className="fade-up flex flex-wrap gap-3" style={{ animationDelay: "0.7s" }}>
            <a
              href="#resume"
              className="inline-flex h-12 items-center rounded-full bg-fg px-6 font-medium text-bg transition-opacity duration-200 hover:opacity-85"
            >
              View resume
            </a>
            <a
              href={profile.resumePdf}
              download="Itay-Twito-CV.pdf"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-glass px-6 font-medium transition-colors duration-200 hover:border-cyan hover:text-cyan"
            >
              <Download className="size-4" aria-hidden /> Download CV
            </a>
          </div>
        </div>

        <a
          href="#resume"
          className="fade-up mt-12 hidden w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-fg md:inline-flex"
          style={{ animationDelay: "1.1s" }}
        >
          <ArrowDown className="size-4 animate-bounce" aria-hidden /> Scroll
        </a>
      </div>
    </section>
  );
}
