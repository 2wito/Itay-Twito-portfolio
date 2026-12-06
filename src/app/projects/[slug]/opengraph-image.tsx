import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export const alt = "Project preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const fontsP = Promise.all([
  readFile(join(process.cwd(), "src", "assets", "syne-800.ttf")),
  readFile(join(process.cwd(), "src", "assets", "inter-500.ttf")),
]);

async function screenshotDataUri(path?: string) {
  if (!path || !/\.(png|jpe?g)$/i.test(path)) return null;
  try {
    const buf = await readFile(join(process.cwd(), "public", path));
    const mime = path.endsWith(".png") ? "image/png" : "image/jpeg";
    return `data:${mime};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  const [shot, [syne, inter]] = await Promise.all([screenshotDataUri(p?.image), fontsP]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "radial-gradient(circle at 0% 0%, rgba(8,145,178,0.45), transparent 45%), radial-gradient(circle at 100% 100%, rgba(79,70,229,0.5), transparent 50%), #09090b",
          color: "#f4f4f5",
          fontFamily: "Inter",
          padding: 64,
          gap: 48,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 24, color: "#22d3ee" }}>{p ? p.categories.join(" / ") : "Project"}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Syne", fontSize: 68, letterSpacing: -2.5, lineHeight: 1 }}>{p?.name ?? "Project"}</div>
            <div style={{ display: "flex", fontSize: 26, color: "#d4d4d8", marginTop: 20, lineHeight: 1.35 }}>
              {p?.short ?? ""}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a1a1aa" }}>{`${profile.name} | itay-twito.com`}</div>
        </div>
        {shot && (
          <div
            style={{
              display: "flex",
              width: 560,
              height: 360,
              borderRadius: 18,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.18)",
              boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot} alt="" width={560} height={360} style={{ objectFit: "cover", objectPosition: "top" }} />
          </div>
        )}
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Syne", data: syne, weight: 800, style: "normal" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
      ],
    }
  );
}
