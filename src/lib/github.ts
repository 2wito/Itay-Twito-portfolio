import { cacheLife } from "next/cache";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";

type GhRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
};

export type EnrichedProject = Project & {
  url?: string;
  stars: number;
  topics: string[];
  pushedAt?: string;
};

export type ExtraRepo = {
  name: string;
  description: string;
  url: string;
  homepage?: string;
  language?: string;
  stars: number;
};

/** Fetch public repos at build time (revalidated hourly on Vercel). */
async function fetchRepos(): Promise<GhRepo[]> {
  "use cache";
  cacheLife("hours");
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`,
      { headers }
    );
    if (!res.ok) return [];
    return (await res.json()) as GhRepo[];
  } catch {
    return [];
  }
}

const HIDDEN = new Set([profile.githubUser.toLowerCase()]);

export async function getPortfolioData(): Promise<{ projects: EnrichedProject[]; extras: ExtraRepo[] }> {
  const repos = await fetchRepos();
  const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));

  const enriched: EnrichedProject[] = projects.map((p) => {
    const gh = p.repo ? byName.get(p.repo.toLowerCase()) : undefined;
    return {
      ...p,
      live: p.live ?? (gh?.homepage || undefined),
      url: p.repo ? `https://github.com/${profile.githubUser}/${p.repo}` : undefined,
      stars: gh?.stargazers_count ?? 0,
      topics: gh?.topics ?? [],
      pushedAt: gh?.pushed_at,
    };
  });

  const curated = new Set(projects.filter((p) => p.repo).map((p) => p.repo!.toLowerCase()));
  const extras: ExtraRepo[] = repos
    .filter((r) => !r.fork && !r.archived && !curated.has(r.name.toLowerCase()) && !HIDDEN.has(r.name.toLowerCase()))
    .map((r) => ({
      name: r.name,
      description: r.description || "",
      url: r.html_url,
      homepage: r.homepage || undefined,
      language: r.language || undefined,
      stars: r.stargazers_count,
    }));

  return { projects: enriched, extras };
}
