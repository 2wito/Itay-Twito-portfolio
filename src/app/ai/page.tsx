import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Footer } from "@/components/contact";
import { Nav } from "@/components/nav";
import { hasSkillIcon, SkillTile } from "@/components/skill-icons";
import { aiIntro, aiPrinciples, aiShipped, aiStayingCurrent, aiTeaching, aiTools, aiWorkflow } from "@/data/ai";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "How I build with AI",
  description: aiIntro.lead,
  alternates: { canonical: "/ai" },
  openGraph: { url: "/ai", title: "How I build with AI — Itay Twito", description: aiIntro.lead },
};

function Section({ title, children, id }: { title: string; children: React.ReactNode; id: string }) {
  return (
    <section aria-labelledby={id} className="grid gap-8 border-t border-line py-16 md:grid-cols-[14rem_1fr] md:py-20">
      <h2 id={id} className="font-display text-3xl font-bold leading-tight tracking-tight">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function AiPage() {
  const shipped = aiShipped
    .map((s) => ({ ...s, project: projects.find((p) => p.slug === s.slug) }))
    .filter((s) => s.project);
  const guide = projects.find((p) => p.slug === "claude-code-hebrew");

  return (
    <>
      <Nav />
      <main className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] overflow-hidden" aria-hidden>
          <div className="mesh absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
        </div>

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <header className="pb-16 pt-36 md:pb-20 md:pt-44">
            <h1 className="font-display text-[clamp(3rem,10vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">{aiIntro.title}</h1>
            <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-muted sm:text-xl">{aiIntro.lead}</p>
          </header>

          <Section title="My toolkit" id="tools">
            <ul className="grid gap-4 sm:grid-cols-2">
              {aiTools.map((t) => (
                <li key={t.name} className="flex gap-4 rounded-2xl border border-line bg-surface p-4 dark:bg-surface/60">
                  {hasSkillIcon(t.name) ? (
                    <ul className="shrink-0" aria-hidden>
                      <SkillTile name={t.name} />
                    </ul>
                  ) : (
                    <span className="grid size-14 shrink-0 place-items-center rounded-[22%] bg-surface-2 font-display font-bold">AI</span>
                  )}
                  <div>
                    <h3 className="font-semibold">{t.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{t.use}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="My workflow" id="workflow">
            <ol className="space-y-8">
              {aiWorkflow.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                  <span className="font-display text-2xl font-bold tabular-nums text-cyan">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-1 max-w-[62ch] leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="AI in what I've shipped" id="shipped">
            <ul className="divide-y divide-line border-y border-line">
              {shipped.map((s) => (
                <li key={s.slug}>
                  <Link href={`/projects/${s.slug}`} className="group flex items-start justify-between gap-6 py-5">
                    <span>
                      <span className="font-display text-xl font-bold group-hover:text-cyan">{s.project!.name}</span>
                      <span className="mt-1 block max-w-[60ch] leading-relaxed text-muted">{s.how}</span>
                    </span>
                    <ArrowRight className="mt-1.5 size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-cyan" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </Section>

          <Section title={aiTeaching.title} id="teaching">
            <p className="max-w-[62ch] text-lg leading-relaxed text-muted">{aiTeaching.body}</p>
            {guide?.live && (
              <a
                href={guide.live}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                <ExternalLink className="size-4" aria-hidden /> Open the course
              </a>
            )}
          </Section>

          <Section title="Principles" id="principles">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {aiPrinciples.map((p) => (
                <li key={p.title} className="rounded-2xl border border-line p-5">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title={aiStayingCurrent.title} id="current">
            <p className="max-w-[62ch] text-lg leading-relaxed text-muted">{aiStayingCurrent.body}</p>
          </Section>

          <div className="mb-24 rounded-3xl border border-line bg-surface p-8 text-center sm:p-12 dark:bg-surface/60">
            <p className="font-display text-3xl font-bold sm:text-4xl">Looking for an engineer who ships with AI?</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/#contact" className="inline-flex h-12 items-center rounded-full bg-fg px-6 font-medium text-bg transition-opacity hover:opacity-85">
                Get in touch
              </Link>
              <Link
                href="/#projects"
                className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 font-medium transition-colors hover:border-cyan hover:text-cyan"
              >
                See projects
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
