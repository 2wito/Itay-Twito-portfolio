"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Lock, Share2, Star, X } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories, type Category } from "@/data/projects";
import type { EnrichedProject } from "@/lib/github";
import { SectionHeading } from "./section-heading";

/* ------------------------------------------------------------------ */

export function Preview({
  project,
  large,
  videoRef,
  playing,
  armed,
  onPlaying,
  priority,
}: {
  project: EnrichedProject;
  large?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  playing?: boolean;
  armed?: boolean;
  onPlaying?: () => void;
  /** Load immediately (use for the main image above the fold). */
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const host = project.live ? new URL(project.live).host.replace(/^www\./, "") : project.repo ? `github.com/2wito/${project.repo}` : "private";
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface-2">
      {/* browser chrome */}
      <div className="flex h-8 items-center gap-2 border-b border-line px-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="mx-auto truncate rounded-md bg-bg/60 px-3 py-0.5 text-[11px] text-muted">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.image && !failed ? (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.name}`}
            fill
            sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            onError={() => setFailed(true)}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
          />
        ) : (
          <Placeholder name={project.name} privateRepo={!project.repo} />
        )}
        {/* Only mounted after the first hover: a <video> in the initial HTML
            can hold back the page's load event in WebKit. */}
        {project.video && videoRef && armed && (
          <video
            ref={videoRef}
            src={project.video}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-hidden
            tabIndex={-1}
            onPlaying={onPlaying}
            className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
    </div>
  );
}

function Placeholder({ name, privateRepo }: { name: string; privateRepo: boolean }) {
  const initials = name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-surface-2">
      <div className="absolute -left-10 -top-10 size-48 rounded-full bg-cyan/25 blur-3xl" aria-hidden />
      <div className="absolute -bottom-10 -right-10 size-56 rounded-full bg-indigo/25 blur-3xl" aria-hidden />
      <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
      <div className="relative flex flex-col items-center gap-3 text-muted">
        <span className="font-display text-6xl font-extrabold tracking-tight text-fg/80">{initials}</span>
        {privateRepo && (
          <span className="inline-flex items-center gap-1.5 text-xs">
            <Lock className="size-3.5" aria-hidden /> Private codebase
          </span>
        )}
      </div>
    </div>
  );
}

export function Tags({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((s) => (
        <li key={s} className="rounded-md border border-line px-2 py-0.5 text-xs text-muted">
          {s}
        </li>
      ))}
      {max && items.length > max && <li className="px-1 py-0.5 text-xs text-muted">+{items.length - max}</li>}
    </ul>
  );
}

/* ------------------------------------------------------------------ */

/**
 * Hover-to-play only where hovering exists, motion is welcome and the
 * browser can actually decode the VP9 WebM previews.
 */
function canPreview() {
  if (typeof window === "undefined") return false;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return document.createElement("video").canPlayType('video/webm; codecs="vp9"') !== "";
}

function ProjectCard({ project, onOpen, wide }: { project: EnrichedProject; onOpen: () => void; wide: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [playing, setPlaying] = useState(false);

  function start() {
    if (!project.video || !canPreview()) return;
    setHovering(true);
    if (!armed) return setArmed(true); // mounts the <video>, which autoplays
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  }
  function stop() {
    setHovering(false);
    setPlaying(false);
    videoRef.current?.pause();
  }
  function onPlaying() {
    // the pointer may have left while the video was still loading
    if (hovering) setPlaying(true);
    else videoRef.current?.pause();
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={wide ? "md:col-span-2" : ""}
    >
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={start}
        onMouseLeave={stop}
        onFocus={start}
        onBlur={stop}
        aria-haspopup="dialog"
        className={`group relative grid h-full w-full cursor-pointer gap-6 rounded-3xl border border-line bg-surface p-4 text-left transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-2xl hover:shadow-cyan/5 sm:p-5 dark:bg-surface/60 ${
          wide ? "lg:grid-cols-[1.4fr_1fr] lg:items-center" : ""
        }`}
      >
        <Preview project={project} large={wide} videoRef={videoRef} playing={playing} armed={armed} onPlaying={onPlaying} />
        <div className="flex h-full flex-col px-1 pb-1">
          <div className="flex items-start justify-between gap-4">
            <h3 className={`font-display font-bold tracking-tight ${wide ? "text-3xl md:text-4xl" : "text-2xl"}`}>{project.name}</h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors duration-200 group-hover:border-cyan group-hover:bg-cyan group-hover:text-bg">
              <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </div>
          <p className="mt-2 leading-relaxed text-muted">{project.short}</p>

          {wide && project.metrics && (
            <dl className="mt-6 grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <dd className="font-display text-2xl font-bold text-cyan">{m.value}</dd>
                  <dt className="text-xs text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <Tags items={project.stack} max={wide ? 6 : 4} />
            {project.stars > 0 && (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted" aria-label={`${project.stars} GitHub stars`}>
                <Star className="size-3.5" aria-hidden /> {project.stars}
              </span>
            )}
          </div>
        </div>
      </button>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ */

function ProjectDrawer({ project, onClose }: { project: EnrichedProject; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%", transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }}
        transition={{ type: "spring", stiffness: 320, damping: 36 }}
        className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col overflow-y-auto border-l border-line bg-bg"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/85 px-6 py-4 backdrop-blur-xl">
          <p className="text-sm text-muted">{project.categories.join(" / ")}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <div>
            <h3 id="drawer-title" className="break-words font-display text-[2.1rem] font-extrabold tracking-tight min-[390px]:text-4xl sm:text-5xl">
              {project.name}
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{project.short}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                <ExternalLink className="size-4" aria-hidden /> Open live site
              </a>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium transition-colors hover:border-cyan hover:text-cyan"
              >
                <FaGithub className="size-4" aria-hidden /> View source
              </a>
            )}
            {!project.url && (
              <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm text-muted">
                <Lock className="size-4" aria-hidden /> Source is private
              </span>
            )}
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium transition-colors hover:border-cyan hover:text-cyan"
            >
              <Share2 className="size-4" aria-hidden /> Project page
            </Link>
          </div>

          <Preview project={project} large />

          {project.metrics && (
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {project.metrics.map((m) => (
                <div key={m.label} className="bg-surface p-4">
                  <dd className="font-display text-2xl font-bold text-cyan">{m.value}</dd>
                  <dt className="text-xs text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}

          <div>
            <h4 className="text-sm font-semibold">The problem</h4>
            <p className="mt-2 max-w-[65ch] leading-relaxed text-muted">{project.problem}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold">What I built</h4>
            <ul className="mt-3 space-y-3">
              {project.built.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-muted">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Stack</h4>
            <div className="mt-3">
              <Tags items={[...new Set([...project.stack, ...project.topics.filter((t) => !project.stack.some((s) => s.toLowerCase().includes(t)))])]} />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */

export function Projects({ projects }: { projects: EnrichedProject[] }) {
  const [filter, setFilter] = useState<Category>("All");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const open = projects.find((p) => p.slug === openSlug) ?? null;

  return (
    <section aria-labelledby="projects-title" id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <SectionHeading
        id="projects-title"
        title="Projects"
        intro="Things I've designed, built and shipped. Open any card for the problem, what I built and the stack."
      />

      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
        <LayoutGroup id="filters">
          {categories.map((c) => {
            const active = filter === c;
            const count = c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={`relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200 ${
                  active ? "border-transparent text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                {active && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                <span className="relative">{c}</span>
                <span className={`relative text-xs tabular-nums ${active ? "text-bg/60" : "text-muted/70"}`}>{count}</span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>

      <motion.ul layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} wide={filter === "All" && !!p.featured} onOpen={() => setOpenSlug(p.slug)} />
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>{open && <ProjectDrawer key={open.slug} project={open} onClose={() => setOpenSlug(null)} />}</AnimatePresence>
    </section>
  );
}
