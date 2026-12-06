"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, House, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { profile } from "@/data/profile";
import { useEffect, useState } from "react";

const links = [
  { href: "/#top", label: "Home", icon: true },
  { href: "/#resume", label: "Resume" },
  { href: "/ai", label: "AI" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      aria-label="Toggle light and dark mode"
      className="grid size-10 cursor-pointer place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg"
    >
      <Sun className="hidden size-[18px] dark:block" aria-hidden />
      <Moon className="size-[18px] dark:hidden" aria-hidden />
    </button>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border pl-5 pr-2 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-line bg-glass shadow-lg shadow-black/10 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/#top" className="-ml-1 flex min-h-11 items-center gap-2.5 px-1 font-display text-base font-bold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" width={32} height={32} className="size-8" />
          <span className="hidden sm:inline">Itay Twito</span>
          <span className="sr-only sm:hidden">Itay Twito home</span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm text-muted transition-colors duration-200 hover:text-fg lg:px-4"
            >
              {l.icon && <House className="size-3.5" aria-hidden />}
              {l.label}
            </Link>
          ))}
          <a
            href={profile.resumePdf}
            download="Itay-Twito-CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-muted transition-colors duration-200 hover:text-fg"
          >
            <Download className="size-3.5" aria-hidden /> CV
          </a>
        </div>

        <div className="flex items-center gap-1">
          {/* Always-visible Home button on phones and tablets (desktop has it in the link row) */}
          <Link
            href="/#top"
            aria-label="Home"
            title="Home"
            className="grid size-10 place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg lg:hidden"
          >
            <House className="size-[18px]" aria-hidden />
          </Link>
          <span className="max-[379px]:hidden">
            <ThemeToggle />
          </span>
          <Link
            href="/#contact"
            title={profile.status}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-3.5 text-sm font-medium text-bg transition-opacity duration-200 hover:opacity-85 sm:px-4"
          >
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Hire me
          </Link>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-full text-muted hover:text-fg lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-glass p-2 backdrop-blur-xl lg:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 font-display text-2xl font-bold hover:bg-surface-2"
              >
                {l.icon && <House className="size-5" aria-hidden />}
                {l.label}
              </Link>
            ))}
            <a
              href={profile.resumePdf}
              download="Itay-Twito-CV.pdf"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl px-4 py-3 font-display text-2xl font-bold hover:bg-surface-2"
            >
              <Download className="size-5" aria-hidden /> Download CV
            </a>
            <div className="flex items-center justify-between rounded-2xl px-4 py-2 min-[380px]:hidden">
              <span className="font-display text-lg font-bold">Theme</span>
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
