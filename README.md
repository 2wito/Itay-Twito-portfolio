# Itay Twito — Portfolio

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide + React Icons · next-themes.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Where to edit things

| What | File |
| --- | --- |
| Name, title, tagline, status, site URL | `src/data/profile.ts` → `profile` |
| Email, phone, WhatsApp, Signal, LinkedIn, GitHub, Facebook, Instagram | `src/data/profile.ts` → constants at the top of the contact section. An empty string hides that card. |
| Resume: highlights, experience, education, skills | `src/data/profile.ts` |
| Projects, categories, descriptions, metrics | `src/data/projects.ts` |
| Your photo | replace `public/profile.jpg` (square, at least 400×400) |
| Project screenshots | `public/projects/<slug>.png` (or `.jpg`) |
| Colors / theme tokens | `src/app/globals.css` |

## GitHub integration

`src/lib/github.ts` calls the GitHub API at build time and caches it for an hour. It merges live stars,
topics and homepage URLs into the curated projects, and lists any other public repos under
"More on GitHub". If the API is down, the curated data still renders. Optional: set `GITHUB_TOKEN`
in Vercel to raise the rate limit.

## Screenshots

```bash
npx playwright install chromium     # first time only
npm run screenshots                 # capture any missing images from live URLs
npm run screenshots -- --force      # re-capture all
npm run screenshots -- fitcheck-ai  # one project
```

Projects without an image show a generated placeholder.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import it at vercel.com/new (framework is detected automatically).
3. After the first deploy, set `profile.siteUrl` in `src/data/profile.ts` to your domain so the
   canonical URL, sitemap and OpenGraph image point to the right place.
