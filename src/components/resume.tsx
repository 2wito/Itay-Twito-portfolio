"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Download, GraduationCap, Layers, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { contactChannels, education, experience, highlights, profile, skillGroups } from "@/data/profile";
import { ChannelIcon } from "./brand-icons";
import { SectionHeading } from "./section-heading";
import { hasSkillIcon, SkillTile } from "./skill-icons";

const tabs = [
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Layers },
  { id: "education", label: "Education", icon: GraduationCap },
] as const;
type TabId = (typeof tabs)[number]["id"];

function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative mx-auto size-40 sm:size-44 lg:mx-0">
      <div className="absolute -inset-1 rounded-[2.3rem] bg-gradient-to-br from-cyan via-indigo to-transparent opacity-70 blur-[2px]" aria-hidden />
      <div className="relative size-full overflow-hidden rounded-[2.2rem] border border-line bg-surface-2">
        {failed ? (
          <div className="grid size-full place-items-center font-display text-5xl font-extrabold text-muted">IT</div>
        ) : (
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="176px"
            className="object-cover"
            onError={() => setFailed(true)}
            priority={false}
          />
        )}
      </div>
    </div>
  );
}

export function Resume() {
  const [tab, setTab] = useState<TabId>("experience");
  const quick = contactChannels.filter((c) => ["email", "linkedin", "github"].includes(c.id));

  return (
    <section aria-labelledby="resume-title" id="resume" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <SectionHeading
        id="resume-title"
        title="Resume"
        intro="Everything a recruiter needs on one card. Browse it here, or download the PDF."
      />

      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-2xl shadow-black/10 dark:bg-surface/70 dark:backdrop-blur-xl"
      >
        {/* top glow line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" aria-hidden />

        <div className="grid grid-cols-1 lg:grid-cols-[22rem_minmax(0,1fr)]">
          {/* Identity column */}
          <div className="min-w-0 border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <ProfilePhoto />
            <div className="mt-6 text-center lg:text-left">
              <h3 className="font-display text-3xl font-extrabold tracking-tight">{profile.name}</h3>
              <p className="mt-1 text-base font-medium">{profile.title}</p>
              <p className="mt-1 text-sm text-muted">{profile.degree}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="size-4" aria-hidden /> {profile.location}
              </p>
              <p className="mt-4 flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-700 max-lg:mx-auto dark:text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
                {profile.status}
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {highlights.map((h) => (
                <div key={h.label} className="bg-surface p-4 dark:bg-surface-2/60">
                  <dt className="text-xs leading-snug text-muted">{h.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-bold tracking-tight">{h.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={profile.resumePdf}
              download="Itay-Twito-CV.pdf"
              className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-fg font-medium text-bg transition-opacity duration-200 hover:opacity-85"
            >
              <Download className="size-4" aria-hidden /> Download CV (PDF)
            </a>

            <div className="mt-4 flex justify-center gap-2 lg:justify-start">
              {quick.map((c) => (
                <a
                  key={c.id}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={c.label}
                  className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-cyan hover:text-cyan"
                >
                  <ChannelIcon id={c.id} className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Detail column */}
          <div className="min-w-0 p-6 sm:p-8 md:p-10">
            <p className="max-w-[65ch] text-base leading-relaxed text-muted md:text-[1.05rem]">{profile.summary}</p>

            <div role="tablist" aria-label="Resume sections" className="mt-8 flex gap-1 overflow-x-auto rounded-full border border-line p-1 sm:w-fit">
              {tabs.map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={active}
                    aria-controls={`panel-${t.id}`}
                    onClick={() => setTab(t.id)}
                    className={`relative flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 sm:flex-none ${
                      active ? "text-bg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {active && (
                      <motion.span layoutId="resume-tab" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 500, damping: 40 }} />
                    )}
                    <t.icon className="relative size-4" aria-hidden />
                    <span className="relative">{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 min-h-[24rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  role="tabpanel"
                  id={`panel-${tab}`}
                  aria-labelledby={`tab-${tab}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  {tab === "experience" && <ExperiencePanel />}
                  {tab === "skills" && <SkillsPanel />}
                  {tab === "education" && <EducationPanel />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.article>
    </section>
  );
}

function ExperiencePanel() {
  return (
    <ol className="relative space-y-10 border-l border-line pl-7">
      {experience.map((e, i) => (
        <li key={e.role} className="relative">
          <span
            className={`absolute -left-[33px] top-1.5 size-3 rounded-full border-2 ${
              i === 0 ? "border-cyan bg-cyan shadow-[0_0_12px] shadow-cyan" : "border-line-strong bg-bg"
            }`}
            aria-hidden
          />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h4 className="text-lg font-semibold leading-snug">{e.role}</h4>
            <span className="text-sm tabular-nums text-muted">{e.period}</span>
          </div>
          <p className="mt-0.5 text-sm text-cyan">{e.org}</p>
          <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-muted">
            {e.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          {e.stack && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools used">
              {e.stack.map((s) => (
                <li key={s} className="rounded-md border border-line bg-surface-2 px-2 py-0.5 text-xs text-muted">
                  {s}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

function SkillsPanel() {
  return (
    <div className="space-y-8">
      {skillGroups.map((g) => {
        const withIcon = g.items.filter(hasSkillIcon);
        const textOnly = g.items.filter((s) => !hasSkillIcon(s));
        return (
          <div key={g.name}>
            <h4 className="text-sm font-semibold">{g.name}</h4>
            {withIcon.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-4">
                {withIcon.map((s) => (
                  <SkillTile key={s} name={s} />
                ))}
              </ul>
            )}
            {textOnly.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {textOnly.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-sm text-fg/85">
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

function EducationPanel() {
  return (
    <div className="space-y-6">
      {education.map((ed) => (
        <div key={ed.degree} className="rounded-2xl border border-line bg-surface-2/50 p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-xl font-semibold">{ed.degree}</h4>
            <span className="rounded-full bg-cyan/10 px-3 py-1 text-sm font-medium text-cyan">{ed.detail}</span>
          </div>
          <p className="mt-1 text-muted">{ed.school}</p>
          <h5 className="mt-6 text-sm font-semibold">Selected coursework</h5>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ed.courses.map((c) => (
              <li key={c} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="text-sm leading-relaxed text-muted">
        Course work on GitHub includes a four-service Node.js REST API for Asynchronous Server-Side Development and a
        NOC/SOC dashboard for Software Engineering Solutions. Both are in the projects below.
      </p>
    </div>
  );
}
