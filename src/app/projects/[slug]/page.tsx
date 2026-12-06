import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { Footer } from "@/components/contact";
import { Nav } from "@/components/nav";
import { Preview, Tags } from "@/components/projects";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { getPortfolioData } from "@/lib/github";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name} — a project by ${profile.name}`;
  return {
    title: p.name,
    description: p.short,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { type: "article", url: `/projects/${p.slug}`, title, description: p.short, siteName: profile.name },
    twitter: { card: "summary_large_image", title, description: p.short },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { projects: all } = await getPortfolioData();
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = all[index];
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-4xl px-5 pb-24 pt-32 sm:px-8">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft className="size-4" aria-hidden /> All projects
        </Link>

        <header className="mt-8">
          <p className="text-sm text-cyan">{project.categories.join(" / ")}</p>
          <h1 className="mt-3 min-w-0 break-words font-display text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.035em] min-[390px]:text-5xl sm:text-7xl">{project.name}</h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted sm:text-xl">{project.short}</p>

          <div className="mt-8 flex flex-wrap gap-3">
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
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium transition-colors hover:border-cyan hover:text-cyan"
              >
                <FaGithub className="size-4" aria-hidden /> View source
              </a>
            ) : (
              <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm text-muted">
                <Lock className="size-4" aria-hidden /> Source is private
              </span>
            )}
          </div>
        </header>

        <div className="mt-12">
          <Preview project={project} large />
        </div>

        {project.metrics && (
          <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-surface p-5">
                <dd className="font-display text-3xl font-bold text-cyan">{m.value}</dd>
                <dt className="mt-1 text-sm text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-16 grid gap-12 md:grid-cols-[12rem_1fr]">
          <h2 className="font-display text-2xl font-bold">The problem</h2>
          <p className="max-w-[65ch] text-lg leading-relaxed text-muted">{project.problem}</p>

          <h2 className="font-display text-2xl font-bold">What I built</h2>
          <ul className="space-y-4">
            {project.built.map((b) => (
              <li key={b} className="flex gap-3 text-lg leading-relaxed text-muted">
                <span className="mt-3 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden />
                {b}
              </li>
            ))}
          </ul>

          <h2 className="font-display text-2xl font-bold">Stack</h2>
          <Tags items={project.stack} />
        </div>

        <nav aria-label="More projects" className="mt-20 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className="group rounded-2xl border border-line p-5 transition-colors hover:border-line-strong">
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <ArrowLeft className="size-4" aria-hidden /> Previous
            </span>
            <span className="mt-1 block font-display text-xl font-bold group-hover:text-cyan">{prev.name}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group rounded-2xl border border-line p-5 text-right transition-colors hover:border-line-strong">
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              Next <ArrowRight className="size-4" aria-hidden />
            </span>
            <span className="mt-1 block font-display text-xl font-bold group-hover:text-cyan">{next.name}</span>
          </Link>
        </nav>

        <div className="mt-16 rounded-3xl border border-line bg-surface p-8 text-center dark:bg-surface/60">
          <p className="font-display text-3xl font-bold">Want to talk about this project?</p>
          <p className="mt-2 text-muted">I&apos;m open to software engineering roles.</p>
          <Link
            href="/#contact"
            className="mt-6 inline-flex h-12 items-center rounded-full bg-fg px-6 font-medium text-bg transition-opacity hover:opacity-85"
          >
            Get in touch
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
