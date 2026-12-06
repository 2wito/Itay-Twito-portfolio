/**
 * Curated project list. `repo` links a card to a public GitHub repo; at build
 * time the site pulls live stars, topics and homepage from the GitHub API and
 * merges them in (see src/lib/github.ts). Everything here still renders if the
 * API is unreachable.
 *
 * Screenshots live in /public/projects/<slug>.(png|jpg). Run
 * `npm run screenshots` to capture the ones that have a live URL.
 */

export const categories = ["All", "Full-Stack & AI", "Systems & C++", "Backend & DevOps"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  name: string;
  repo?: string; // GitHub repo name under the profile user
  live?: string;
  image?: string;
  /** Short muted loop played on hover; record with `npm run previews`. */
  video?: string;
  categories: Exclude<Category, "All">[];
  featured?: boolean;
  short: string;
  problem: string;
  built: string[];
  stack: string[];
  metrics?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "claude-code-hebrew",
    name: "Claude Code: Zero to Hero",
    repo: "claude-zero-2-hero",
    live: "https://www.claude-code-hebrew.com",
    image: "/projects/claude-code-hebrew.png",
    video: "/projects/claude-code-hebrew.webm",
    featured: true,
    categories: ["Full-Stack & AI"],
    short: "A bilingual (Hebrew RTL + English) interactive course that teaches non-developers to build with Claude Code.",
    problem: "AI coding tools are documented almost entirely in English and assume you're already a developer.",
    built: [
      "Full course from install to shipping, written in MDX with a Hebrew right-to-left layout and an English version.",
      "i18n routing, RTL-aware components and typography on Tailwind 4.",
      "Deployed on Vercel with a custom domain.",
    ],
    stack: ["Next.js 15", "MDX", "TypeScript", "Tailwind 4", "i18n / RTL", "Vercel"],
  },
  {
    slug: "mn-burger",
    name: "M&N Burger",
    live: "https://m-n-burger.vercel.app",
    image: "/projects/mn-burger.png",
    video: "/projects/mn-burger.webm",
    featured: true,
    categories: ["Full-Stack & AI"],
    short: "The website I built for a burger restaurant. Thousands of visitors a month browse the menu and order from it.",
    problem: "A busy neighborhood restaurant needed a fast, mobile-first site where customers can see the menu and get to ordering in one tap.",
    built: [
      "Single-page Hebrew (RTL) site with the full menu, sauces and drinks, managed from one data file.",
      "Direct links to Wolt, WhatsApp, Instagram and TikTok, plus opening hours and location.",
      "Python scripts that prepare the food photography and cut out dish backgrounds automatically.",
      "Privacy, terms and accessibility pages; deployed on Vercel.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Python", "Vercel"],
    metrics: [{ value: "1,000+", label: "visitors every month" }],
  },
  {
    slug: "ez-amirnet",
    name: "EZ AMIRNET",
    repo: "Amirnet150",
    live: "https://www.amirnet-150.com",
    image: "/projects/ez-amirnet.png",
    video: "/projects/ez-amirnet.webm",
    categories: ["Full-Stack & AI"],
    short: "A free simulator for Israel's Amirnet English exam, with timed sections, score estimates and flashcards.",
    problem: "Prep courses for the university English placement test are expensive, and free practice rarely matches the real test's timing and format.",
    built: [
      "Reproduces the structure, question formats and timing rules of the real test.",
      "Score estimate after each simulation, plus vocabulary flashcards.",
      "Hebrew RTL interface with a JSON question bank and Zustand state.",
    ],
    stack: ["Next.js 15", "TypeScript", "Zustand", "Tailwind v4", "Vercel"],
  },
  {
    slug: "fitcheck-ai",
    name: "FitCheck AI",
    repo: "FitCheck-AI",
    live: "https://fit-check-ai-lyart.vercel.app",
    image: "/projects/fitcheck-ai.png",
    video: "/projects/fitcheck-ai.webm",
    categories: ["Full-Stack & AI"],
    short: "A virtual closet and AI stylist: photograph your clothes, then build outfits by hand or let Gemini pick one.",
    problem: "Most people wear a fraction of what they own because they can't see their closet at a glance or plan outfits ahead.",
    built: [
      "Upload a photo or search a product online; the background is removed and Gemini tags category, colors, season and style.",
      "Drag-and-drop outfit canvas with resize and layering, saved by name and occasion.",
      "AI stylist that assembles an outfit from your own closet for a given occasion and season.",
      "Public and private closets with Supabase Auth, plus a calendar planner with wear tracking.",
    ],
    stack: ["Next.js 16", "TypeScript", "Supabase", "Prisma 7", "Gemini", "Vercel AI SDK", "shadcn/ui", "Tailwind"],
  },
  {
    slug: "ez-health",
    name: "EZ Health",
    repo: "EZ-Health",
    live: "https://ez-health-six.vercel.app",
    image: "/projects/ez-health.png",
    video: "/projects/ez-health.webm",
    categories: ["Full-Stack & AI", "Systems & C++"],
    short:
      "Apple Health analytics with an AI training coach, powered by a C++20 parser compiled to WebAssembly.",
    problem:
      "Apple's Health export is a single XML file that can run to hundreds of megabytes. The phone shows the data but doesn't let you analyze it or plan training from it.",
    built: [
      "Streaming export.zip import with iOS-style dashboards for heart rate, HRV, sleep stages, activity and workouts.",
      "A C++20 telemetry engine (memory-mapped file, custom memory pool, hand-written XML parser) that runs in the browser as WebAssembly and natively as a CLI.",
      "Parses a 2-million-record, 361 MB export in about 0.3 s at ~75 MB peak memory, with a TypeScript fallback that produces identical records.",
      "An AI coach (Vercel AI SDK, OpenAI or Gemini) that plans running and strength sessions from actual recovery data.",
      "Python pipeline and Bash stress tests, profiled with ASan and Valgrind; CI on GitHub Actions.",
    ],
    stack: ["Next.js 15", "TypeScript", "C++20", "WebAssembly", "Prisma 7", "PostgreSQL", "Vercel AI SDK", "Python", "Tailwind v4"],
    metrics: [
      { value: "0.3 s", label: "to parse 2M records" },
      { value: "7M/s", label: "records parsed per second" },
      { value: "75 MB", label: "peak memory" },
    ],
  },
  {
    slug: "linux-zero-2-hero",
    name: "Linux: Zero to Hero",
    repo: "Linux-Zero-2-Hero",
    live: "https://linux-zero-2-hero.vercel.app",
    image: "/projects/linux-zero-2-hero.png",
    video: "/projects/linux-zero-2-hero.webm",
    categories: ["Systems & C++"],
    short: "A free Hebrew Linux guide, from the first terminal command to advanced administration.",
    problem: "There's very little structured Linux material in Hebrew for people starting out.",
    built: [
      "Structured course content in MDX that starts at the first terminal command and builds to advanced topics.",
      "Hebrew RTL layout built with Next.js and deployed on Vercel.",
    ],
    stack: ["Next.js", "MDX", "TypeScript", "Linux", "Bash"],
  },
  {
    slug: "noc-out",
    name: "(K) NOC (K) OUT",
    repo: "EZ-Dashboard",
    live: "https://2wito.github.io/EZ-Dashboard/",
    image: "/projects/noc-out.jpg",
    video: "/projects/noc-out.webm",
    categories: ["Backend & DevOps"],
    short: "A command center for NOC teams: shift handoffs, customer health, environments, tickets and runbooks on one screen.",
    problem:
      "A NOC engineer starting a shift juggles Grafana, Jira, Slack, spreadsheets and a wiki. Context switching is where incidents get missed.",
    built: [
      "Shift handoff, customer health, cloud environments, ticket desk, runbooks and world clocks in one view.",
      "A single HTML file with vanilla ES2020 and no framework or build step, so it runs anywhere.",
      "Python tooling around it; grew out of the dashboard my team uses daily.",
    ],
    stack: ["JavaScript (ES2020)", "HTML5", "CSS custom properties", "Python"],
  },
];
