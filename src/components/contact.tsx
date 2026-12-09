"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Copy } from "lucide-react";
import { contactChannels, profile, type ContactChannel } from "@/data/profile";
import { ChannelIcon, channelBg, channelTint } from "./brand-icons";
import { ChannelLink, channelCopy, useChannelDisplay } from "./channel-link";
import { useToast } from "./toast";

function ChannelCard({ c, index }: { c: ContactChannel; index: number }) {
  const toast = useToast();
  const display = useChannelDisplay(c);

  async function copy() {
    const value = channelCopy(c);
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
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
      className="group relative flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 min-[380px]:gap-4 min-[380px]:p-4 transition-colors duration-200 hover:border-[color:var(--tint)] dark:bg-surface/60"
    >
      <span
        className="grid size-11 shrink-0 min-[380px]:size-12 place-items-center rounded-[22%] text-white shadow-sm ring-1 ring-black/5 transition-transform duration-200 group-hover:-translate-y-0.5 dark:ring-white/10"
        style={{ background: channelBg[c.id] }}
      >
        <ChannelIcon id={c.id} className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-muted">{c.label}</p>
        <ChannelLink
          channel={c}
          className="block truncate text-[15px] font-medium min-[380px]:text-base after:absolute after:inset-0 after:rounded-2xl"
        >
          {display}
        </ChannelLink>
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
          <span className="pointer-events-none grid size-11 place-items-center max-[379px]:hidden text-muted transition-colors group-hover:text-[color:var(--tint)]" aria-hidden>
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
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 id="contact-title" className="min-w-0 font-display text-[clamp(1.85rem,10vw,3rem)] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-6xl">
              Let&apos;s build something.
            </h2>
            <div className="lg:justify-self-end">
              <p className="max-w-md text-lg leading-relaxed text-muted">
                I&apos;m looking for an entry-level or junior software engineering role on a product team. Pick whichever channel suits you; I usually reply the same day.
              </p>
              {email && (
                <ChannelLink
                  channel={email}
                  className="mt-6 inline-flex h-12 items-center rounded-full bg-fg px-6 font-medium text-bg transition-opacity duration-200 hover:opacity-85"
                >
                  Email {profile.firstName}
                </ChannelLink>
              )}
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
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
          {profile.name}. {profile.status}.
        </p>
        <a href="#top" className="-my-2 inline-flex min-h-11 items-center px-2 transition-colors hover:text-fg">
          Back to top
        </a>
      </div>
    </footer>
  );
}
