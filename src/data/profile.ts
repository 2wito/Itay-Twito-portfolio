/**
 * Single source of truth for everything personal on the site.
 * Edit the values here; every section reads from this file.
 *
 * Empty strings ("") hide a channel automatically.
 */

export const profile = {
  name: "Itay Twito",
  firstName: "Itay",
  lastName: "Twito",
  title: "Junior Software Engineer",
  degree: "B.Sc. Computer Science — 96 GPA, Dean's List",
  location: "Holon / Tel Aviv, Israel",
  status: "Open to Junior Software Engineer roles",
  /** Short form for tight spaces (nav button, share banner pill). */
  statusShort: "Open to work",
  photo: "/profile.jpg",
  siteUrl: "https://www.itay-twito.com",
  githubUser: "2wito",
  tagline:
    "I build and ship products with today's most advanced AI tools, from Claude Code and Cursor to LLM APIs, and I teach others to do the same. I follow every new release in the AI world closely. CS graduate, NOC & QA engineer at a Tel Aviv cybersecurity company, IDF reserve commander.",
  resumePdf: "/Itay-Twito-CV.pdf",
  summary:
    "Computer Science graduate from HIT with a 96 GPA and Dean's List all three years. For the past 1.5+ years I've worked at a leading cybersecurity company in Tel Aviv, combining NOC and QA in a 24/7 global operation with building the internal tools my team runs on. I build with Claude Code, Cursor and LLM APIs at work and at home, and I wrote a Hebrew guide that teaches non-developers to do the same.",
};

/** The "what I'm looking for" block right under the hero. */
export const lookingFor = {
  heading: "Looking for a Junior Software Engineer role",
  lead: "Hiring a junior engineer? I want to join a product team and build software full time. I already ship full-stack products, and I know what happens to code after it reaches production.",
  wants: [
    { label: "Role", value: "Junior Software Engineer" },
    { label: "Team", value: "A product team in a development environment" },
    { label: "Location", value: "Holon / Tel Aviv, Israel" },
  ],
  brings: [
    "Full-stack TypeScript: React, Next.js, Node.js, PostgreSQL",
    "Real products shipped and used: dashboards, exam simulator, AI apps",
    "1.5+ years in a 24/7 production operation: deployments, QA, incident root-cause",
    "Fast with AI coding tools, with the CS fundamentals to check the output",
  ],
};

export type ContactChannel = {
  id: "email" | "phone" | "whatsapp" | "signal" | "linkedin" | "github" | "facebook" | "instagram";
  label: string;
  /** What is shown on the card (handle, number, address). */
  display: string;
  /** Where the primary action goes. */
  href: string;
  /** Value copied to clipboard. Omit to hide the copy button. */
  copy?: string;
  hint: string;
  /**
   * display / copy / href are encoded with reveal() from src/lib/obfuscate.ts
   * and decoded only in the browser, so scrapers never see them.
   */
  protected?: true;
  /** Shown during server render (and before hydration) instead of an encoded display. */
  fallbackDisplay?: string;
};

/* ------------------------------------------------------------------ */
/*  Contact channels — plug in your handles here                       */
/* ------------------------------------------------------------------ */
/*
 * Email and phone are stored encoded (see src/lib/obfuscate.ts for how to
 * generate new values). Never put them here as plain text.
 */
const EMAIL_ENC = "bW9jLmxpYW1nQG90aXcyeWF0aQ==";
const MAILTO_ENC =
  "ZWxvcjAyJXJlZW5pZ25FMDIlZXJhd3Rmb1MwMiVyb2ludUo9dGNlamJ1cz9tb2MubGlhbWdAb3RpdzJ5YXRpOm90bGlhbQ=="; // email link with the "Junior Software Engineer role" subject
const TEL_ENC = "NDQxNzc3MjM1Mjc5KzpsZXQ=";
const WHATSAPP_ENC =
  "LmVsb3IwMiVhMDIldHVvYmEwMiVrbGF0MDIlb3QwMiVkZXRuYXcwMiVkbmEwMiVvaWxvZnRyb3AwMiVydW95MDIld2FzMDIlSTAyJUMyJXlhdEkwMiVpSD10eGV0PzQ0MTc3NzIzNTI3OS9lbS5hdy8vOnNwdHRo"; // WhatsApp link with a prefilled message
const SIGNAL_PHONE_ENC = "NDQxNzc3MjM1Mjc5Ky9wIy9lbS5sYW5naXMvLzpzcHR0aA==";
const SIGNAL_USERNAME = ""; // e.g. "itay.42" — leave "" to use your phone number
const LINKEDIN = "https://www.linkedin.com/in/itay-twito";
const GITHUB = "https://github.com/2wito";
const FACEBOOK = ""; // e.g. "https://www.facebook.com/your.profile"
const INSTAGRAM = ""; // e.g. "https://www.instagram.com/your.handle"

export const contactChannels: ContactChannel[] = (
  [
    {
      id: "email",
      label: "Email",
      display: EMAIL_ENC,
      href: MAILTO_ENC,
      copy: EMAIL_ENC,
      fallbackDisplay: "Send me an email",
      protected: true,
      hint: "Best for job offers and intros",
    },
    {
      id: "phone",
      label: "Phone",
      display: "Call me",
      href: TEL_ENC,
      protected: true,
      hint: "Tap to call, Israel time (GMT+2)",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      display: "Chat on WhatsApp",
      href: WHATSAPP_ENC,
      protected: true,
      hint: "Fastest way to reach me",
    },
    {
      id: "signal",
      label: "Signal",
      display: SIGNAL_USERNAME ? `@${SIGNAL_USERNAME}` : "Message on Signal",
      href: SIGNAL_USERNAME ? `https://signal.me/#u/${SIGNAL_USERNAME}` : SIGNAL_PHONE_ENC,
      copy: SIGNAL_USERNAME || undefined,
      ...(SIGNAL_USERNAME ? {} : { protected: true as const }),
      hint: "End-to-end encrypted chat",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      display: "in/itay-twito",
      href: LINKEDIN,
      hint: "Experience and recommendations",
    },
    {
      id: "github",
      label: "GitHub",
      display: "@2wito",
      href: GITHUB,
      hint: "Source for every project here",
    },
    {
      id: "facebook",
      label: "Facebook",
      display: "Itay Twito",
      href: FACEBOOK,
      hint: "Say hi",
    },
    {
      id: "instagram",
      label: "Instagram",
      display: "Itay Twito",
      href: INSTAGRAM,
      hint: "Life outside the terminal",
    },
  ] satisfies ContactChannel[]
).filter((c) => c.href !== "");

/* ------------------------------------------------------------------ */
/*  Resume                                                             */
/* ------------------------------------------------------------------ */

export const highlights = [
  { value: "96", label: "GPA at HIT" },
  { value: "3/3", label: "Years on the Dean's List" },
  { value: "1.5+", label: "Years in a 24/7 global operation" },
  { value: "10h", label: "Saved weekly by my team dashboard" },
];

export type TimelineItem = {
  role: string;
  org: string;
  period: string;
  points: string[];
  stack?: string[];
};

export const experience: TimelineItem[] = [
  {
    role: "NOC & QA Specialist — Internal Tools Development",
    org: "Leading Cybersecurity Company, Tel Aviv",
    period: "Mar 2025 – Present",
    points: [
      "Initiated, built and deployed an internal team dashboard for deployment monitoring and automated shift scheduling. The team adopted it and it saves ~10 hours a week.",
      "Run production deployments and manual QA for new releases; track and verify defects in Jira through resolution.",
      "Troubleshoot live incidents on Linux with Grafana and OpenSearch for log and root-cause analysis in a 24/7 global operation.",
      "Partner with R&D and Product to resolve production bugs.",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "Linux", "Grafana", "OpenSearch", "Jira"],
  },
];

export const education = [
  {
    degree: "B.Sc. Computer Science",
    school: "HIT — Holon Institute of Technology",
    detail: "GPA 96 · Dean's List all three years",
    courses: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Asynchronous Server-Side Development",
      "Software Engineering Solutions",
    ],
  },
];

/**
 * Names that match a tile in src/components/skill-icons.tsx render as a
 * colored logo; anything else renders as a text pill.
 */
export const skillGroups: { name: string; items: string[] }[] = [
  { name: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++", "C", "HTML", "CSS"] },
  { name: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "MDX", "Zustand"] },
  {
    name: "Backend & Cloud",
    items: ["Node.js", "Express", "FastAPI", "PostgreSQL", "Supabase", "Prisma", "MongoDB", "Firebase", "Docker", "Vercel"],
  },
  { name: "AI", items: ["Claude Code", "Cursor", "Gemini", "Vercel AI SDK", "LLM APIs", "Prompt engineering", "AI training & workshops"] },
  { name: "Tools & Ops", items: ["Linux", "Bash", "Git", "GitHub", "VS Code", "Jira", "Grafana", "OpenSearch", "Manual QA", "Root-cause analysis"] },
  { name: "Spoken", items: ["Hebrew (native)", "English (fluent)", "Spanish (conversational)"] },
];
