"use client";

import { motion } from "framer-motion";
import { contactChannels } from "@/data/profile";
import { ChannelIcon } from "./brand-icons";

const RAIL = ["github", "linkedin", "whatsapp", "email"] as const;

/** Fixed quick-access social bar on large screens. */
export function SocialRail() {
  const items = contactChannels.filter((c) => (RAIL as readonly string[]).includes(c.id));
  return (
    <motion.aside
      aria-label="Quick contact"
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed bottom-8 left-6 z-40 hidden flex-col items-center gap-1 xl:flex"
    >
      {items.map((c) => (
        <a
          key={c.id}
          href={c.href}
          target={c.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={c.label}
          title={c.label}
          className="grid size-10 place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-cyan"
        >
          <ChannelIcon id={c.id} className="size-[18px]" />
        </a>
      ))}
      <span className="mt-2 h-20 w-px bg-line-strong" aria-hidden />
    </motion.aside>
  );
}
