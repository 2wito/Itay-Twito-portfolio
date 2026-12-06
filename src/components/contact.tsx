"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Copy } from "lucide-react";
import { contactChannels, profile, type ContactChannel } from "@/data/profile";
import { ChannelIcon, channelBg, channelTint } from "./brand-icons";
import { useToast } from "./toast";

function ChannelCard({ c, index }: { c: ContactChannel; index: number }) {
  const toast = useToast();
  const external = c.href.startsWith("http");

  async function copy() {
    if (!c.copy) return;
    try {
      await navigator.clipboard.writeText(c.copy);
      toast(`${c.label} copied`);
    } catch {
      toast(`Couldn't copy. Select the text instead.`);
    }
  }

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      style={{ "--tint": channelTint[c.id] } as React.CSSProperties}
      className="group relative flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors duration-200 hover:border-[color:var(--tint)] dark:bg-surface/60"
    >
      <span
        className="grid size-12 shrink-0 place-items-center rounded-[22%] text-white shadow-sm ring-1 ring-black/5 transition-transform duration-200 group-hover:-translate-y-0.5 dark:ring-white/10"
        style={{ background: channelBg[c.id] }}
      >
        <ChannelIcon id={c.id} className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-muted">{c.label}</p>
        <a
          href={c.href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="block truncate font-medium after:absolute after:inset-0 after:rounded-2xl"
        >
          {c.display}
        </a>
        <p className="truncate text-xs text-muted">{c.hint}</p>
      </div>
      <div className="relative z-10 flex shrink-0 gap-1">
        {c.copy && (
          <button
            type="button"
            onClick={copy}
            aria-label={`Copy ${c.label}`}
            title={`Copy ${c.label}`}
            className="grid size-11 cursor-pointer place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg"
          >
            <Copy className="size-4" aria-hidden />
          </button>
        )}
        {!c.copy && (
          <span className="pointer-events-none grid size-11 place-items-center text-muted transition-colors group-hover:text-[color:var(--tint)]" aria-hidden>
            <ArrowUpRight className="size-4" />
          </span>
        )}
      </div>
    </motion.li>
  );
}

export function Contact() {
  const email = contactChannels.find((c) => c.id === "email");
  return (
    <section aria-labelledby="contact-title" id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="blob blob-b bottom-[-10%] left-1/2 size-[14vmax] -translate-x-1/2 !opacity-25" />
      </div>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
            <h2 id="contact-title" className="min-w-0 break-words font-display text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.035em] min-[390px]:text-5xl sm:text-6xl md:text-7xl">
              Let&apos;s build something.
            </h2>
            <div className="md:justify-self-end">
              <p className="max-w-md text-lg leading-relaxed text-muted">
                I&apos;m looking for an entry-level or junior software engineering role on a product team. Pick whichever channel suits you; I usually reply the same day.
              </p>
              {email && (
                <a
                  href={email.href}
                  className="mt-6 inline-flex h-12 items-center rounded-full bg-fg px-6 font-medium text-bg transition-opacity duration-200 hover:opacity-85"
                >
                  Email {profile.firstName}
                </a>
              )}
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {contactChannels.map((c, i) => (
              <ChannelCard key={c.id} c={c} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          {profile.name}. Built with Next.js, Tailwind and Framer Motion.
        </p>
        <a href="#top" className="-my-2 inline-flex min-h-11 items-center px-2 transition-colors hover:text-fg">
          Back to top
        </a>
      </div>
    </footer>
  );
}
