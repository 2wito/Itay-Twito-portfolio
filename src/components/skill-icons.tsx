import type { IconType } from "react-icons";
import {
  SiC,
  SiClaude,
  SiCplusplus,
  SiCss,
  SiCursor,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGnubash,
  SiGooglegemini,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiLinux,
  SiMdx,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpensearch,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

type Tile = { Icon: IconType; bg: string; fg: string };

/** Brand-colored tiles, keyed by the exact skill name used in profile.ts. */
const tiles: Record<string, Tile> = {
  TypeScript: { Icon: SiTypescript, bg: "#3178C6", fg: "#fff" },
  JavaScript: { Icon: SiJavascript, bg: "#F0DB4F", fg: "#1a1a1a" },
  Python: { Icon: SiPython, bg: "#1E2533", fg: "#FFD43B" },
  "C++": { Icon: SiCplusplus, bg: "#00599C", fg: "#fff" },
  C: { Icon: SiC, bg: "#3949AB", fg: "#fff" },
  HTML: { Icon: SiHtml5, bg: "#E34F26", fg: "#fff" },
  CSS: { Icon: SiCss, bg: "#1572B6", fg: "#fff" },
  React: { Icon: SiReact, bg: "#1E2533", fg: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, bg: "#1E2533", fg: "#fff" },
  "Tailwind CSS": { Icon: SiTailwindcss, bg: "#1E2533", fg: "#38BDF8" },
  MDX: { Icon: SiMdx, bg: "#1E2533", fg: "#F9AC00" },
  "Node.js": { Icon: SiNodedotjs, bg: "#1E2533", fg: "#5FA04E" },
  Express: { Icon: SiExpress, bg: "#1E2533", fg: "#fff" },
  FastAPI: { Icon: SiFastapi, bg: "#009688", fg: "#fff" },
  PostgreSQL: { Icon: SiPostgresql, bg: "#1E2533", fg: "#6CA0DC" },
  Supabase: { Icon: SiSupabase, bg: "#1E2533", fg: "#3ECF8E" },
  Prisma: { Icon: SiPrisma, bg: "#5A67D8", fg: "#fff" },
  MongoDB: { Icon: SiMongodb, bg: "#0F3D2A", fg: "#47A248" },
  Firebase: { Icon: SiFirebase, bg: "#1E2533", fg: "#FFCA28" },
  Docker: { Icon: SiDocker, bg: "#2496ED", fg: "#fff" },
  Vercel: { Icon: SiVercel, bg: "#1E2533", fg: "#fff" },
  Linux: { Icon: SiLinux, bg: "#1E2533", fg: "#FCC624" },
  Bash: { Icon: SiGnubash, bg: "#1E2533", fg: "#fff" },
  Git: { Icon: SiGit, bg: "#F05032", fg: "#fff" },
  GitHub: { Icon: SiGithub, bg: "#1E2533", fg: "#fff" },
  "VS Code": { Icon: VscVscode, bg: "#1E2533", fg: "#23A9F2" },
  "Claude Code": { Icon: SiClaude, bg: "#1E2533", fg: "#D97757" },
  Cursor: { Icon: SiCursor, bg: "#1E2533", fg: "#fff" },
  Gemini: { Icon: SiGooglegemini, bg: "#1E2533", fg: "#8E75FF" },
  Jira: { Icon: SiJira, bg: "#0052CC", fg: "#fff" },
  Grafana: { Icon: SiGrafana, bg: "#1E2533", fg: "#F46800" },
  OpenSearch: { Icon: SiOpensearch, bg: "#005EB8", fg: "#fff" },
};

export function hasSkillIcon(name: string) {
  return name in tiles;
}

export function SkillTile({ name }: { name: string }) {
  const t = tiles[name];
  if (!t) return null;
  return (
    <li className="group flex w-16 flex-col items-center gap-1.5">
      <span
        className="grid size-14 place-items-center rounded-[22%] shadow-sm ring-1 ring-black/5 transition-transform duration-200 group-hover:-translate-y-0.5 dark:ring-white/10"
        style={{ background: t.bg, color: t.fg }}
      >
        <t.Icon className="size-8" aria-hidden />
      </span>
      <span className="text-center text-[11px] leading-tight text-muted">{name}</span>
    </li>
  );
}
