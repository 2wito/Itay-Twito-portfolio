"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

const ease = [0.16, 1, 0.3, 1] as const;

function SplitWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "105%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.9, ease, delay: delay + i * 0.035 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, color-mix(in oklab, var(--cyan) 18%, transparent), transparent 60%)`;

  return (
    <section
      id="top"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Fluid mesh background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="blob blob-a left-[-10%] top-[-15%] size-[55vmax]" />
        <div className="blob blob-b right-[-20%] top-[10%] size-[50vmax]" />
        <div className="blob blob-c bottom-[-30%] left-[20%] size-[45vmax]" />
        <div className="absolute inset-0 bg-bg/55" />
        <div className="grid-lines absolute inset-0" />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        <div className="grain absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-10 pt-32 sm:px-8 md:pb-14">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.1 }}
          className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-glass px-3.5 py-1.5 text-sm backdrop-blur-md"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {profile.status}
        </motion.p>

        <h1 className="font-display text-[clamp(3.6rem,19vw,13.5rem)] font-extrabold leading-[0.86] tracking-[-0.045em]">
          <span className="sr-only">{profile.name}</span>
          <SplitWord word={profile.firstName} delay={0.2} />
          <br />
          <span className="text-gradient">
            <SplitWord word={profile.lastName} delay={0.42} />
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.85 }}
            className="max-w-xl"
          >
            <p className="text-xl font-medium leading-snug sm:text-2xl">
              {profile.title}. {profile.degree}.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{profile.tagline}</p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="size-4" aria-hidden /> {profile.location}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1 }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#resume"
              className="inline-flex h-12 items-center rounded-full bg-fg px-6 font-medium text-bg transition-opacity duration-200 hover:opacity-85"
            >
              View resume
            </a>
            <a
              href={profile.resumePdf}
              download="Itay-Twito-CV.pdf"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-glass px-6 font-medium backdrop-blur-md transition-colors duration-200 hover:border-cyan hover:text-cyan"
            >
              <Download className="size-4" aria-hidden /> Download CV
            </a>
          </motion.div>
        </div>

        <motion.a
          href="#resume"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-12 hidden w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-fg md:inline-flex"
        >
          <ArrowDown className="size-4 animate-bounce" aria-hidden /> Scroll
        </motion.a>
      </div>
    </section>
  );
}
