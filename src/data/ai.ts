/**
 * Content for the /ai page ("How I build with AI"). Edit freely.
 * Skill names in `tools` that match a tile in skill-icons.tsx get a logo.
 */

export const aiIntro = {
  title: "How I build with AI",
  lead:
    "AI coding agents changed how fast one engineer can ship. I use them every day, at work and at home, and I teach other people to use them. This is how I work, what I've shipped with it, and how I keep up.",
};

export const aiTools: { name: string; use: string }[] = [
  { name: "Claude Code", use: "My main agent. Planning, multi-file changes, refactors and debugging straight from the terminal." },
  { name: "Cursor", use: "Editor-level work: quick edits, reading unfamiliar code, inline questions." },
  { name: "Gemini", use: "In-product AI: image tagging and outfit styling in FitCheck, scheduling in the reserve unit platform." },
  { name: "Vercel AI SDK", use: "One interface for OpenAI and Gemini, streaming responses and structured output." },
  { name: "GitHub", use: "CI with GitHub Actions, so agent-written code goes through the same checks as mine." },
  { name: "Vercel", use: "Preview deployments for every change, so I review the real thing, not a diff." },
];

/** A real sequence, so it's numbered on the page. */
export const aiWorkflow: { title: string; body: string }[] = [
  {
    title: "Define done before writing code",
    body: "I write down what the feature must do and how I'll check it. Agents are only as good as the goal you give them.",
  },
  {
    title: "Plan with the agent, then decide",
    body: "I ask for a plan first and push back on it: data model, edge cases, what could break. The architecture decisions stay mine.",
  },
  {
    title: "Build in small, reviewable steps",
    body: "One change at a time, each one small enough to read. Content and config live in plain data files so they're easy to change later.",
  },
  {
    title: "Verify like I didn't write it",
    body: "Type checks, lint, tests and CI, then I open it in a real browser on desktop and mobile. For performance-critical code I measure: EZ Health's C++ parser was profiled with ASan and Valgrind.",
  },
  {
    title: "Ship, watch, iterate",
    body: "Deploy to Vercel, check it live, then improve. My NOC background means I care about what happens after release.",
  },
];

export const aiPrinciples: { title: string; body: string }[] = [
  { title: "I own every line", body: "If an agent wrote it, I still have to be able to explain it, test it and fix it." },
  { title: "Fundamentals first", body: "A 96 GPA in CS means I can tell when generated code is wrong, not just when it fails to compile." },
  { title: "AI where it helps users", body: "In my products AI does a real job — tagging clothes, coaching training — instead of being a chatbot bolted on." },
];

export const aiShipped: { slug: string; how: string }[] = [
  { slug: "fitcheck-ai", how: "Gemini tags every uploaded item and acts as a stylist that builds outfits from your own closet." },
  { slug: "ez-health", how: "An AI coach plans running and strength sessions from your real recovery data, through the Vercel AI SDK." },
  { slug: "claude-code-hebrew", how: "A free bilingual course that teaches people with no coding background to build with Claude Code." },
];

export const aiTeaching = {
  title: "Teaching AI",
  body:
    "I wrote Claude Code: Zero to Hero, a free bilingual course in Hebrew and English that takes people with no coding background from installing Claude Code to shipping their own projects. I also wrote a free Hebrew Linux guide, because working with agents goes much better when you're comfortable in a terminal.",
};

export const aiStayingCurrent = {
  title: "Staying current",
  body:
    "The tools change every few weeks. I follow model and tool releases closely, read the changelogs, and try new features on side projects before I rely on them at work. When something proves itself, it goes into my workflow and into the course.",
};
