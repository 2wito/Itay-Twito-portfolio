import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Software Engineer. B.Sc. Computer Science, 96 GPA. Open to software engineering roles.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The key facts shown on the share banner (WhatsApp, LinkedIn, Slack...). */
const facts = [
  "B.Sc. Computer Science, 96 GPA, Dean's List",
  "Builds full-stack products with advanced AI tools",
  "NOC & QA engineer at a cybersecurity company",
  "Created a Hebrew course teaching Claude Code",
];

export default async function OgImage() {
  const [photo, syne, inter] = await Promise.all([
    readFile(join(process.cwd(), "public", "profile.jpg")),
    readFile(join(process.cwd(), "src", "assets", "syne-800.ttf")),
    readFile(join(process.cwd(), "src", "assets", "inter-500.ttf")),
  ]);
  const photoUri = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const bar = { position: "absolute" as const, background: "#fff", borderRadius: 2 };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 52,
          padding: "0 64px",
          color: "#f4f4f5",
          fontFamily: "Inter",
          background:
            "radial-gradient(circle at 8% 0%, rgba(8,145,178,0.55), transparent 42%), radial-gradient(circle at 100% 20%, rgba(79,70,229,0.55), transparent 48%), radial-gradient(circle at 60% 120%, rgba(124,58,237,0.45), transparent 50%), #09090b",
        }}
      >
        {/* Photo with gradient ring */}
        <div
          style={{
            display: "flex",
            width: 330,
            height: 330,
            padding: 6,
            borderRadius: 84,
            background: "linear-gradient(135deg, #22d3ee, #6366f1 60%, rgba(99,102,241,0.2))",
            flexShrink: 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoUri} alt="" width={318} height={318} style={{ borderRadius: 78, objectFit: "cover" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          {/* IT mark */}
          <div style={{ display: "flex", position: "relative", width: 44, height: 44, borderRadius: 11, background: "linear-gradient(135deg, #22d3ee, #6366f1)" }}>
            <div style={{ ...bar, left: 8, top: 11, width: 6, height: 22 }} />
            <div style={{ ...bar, left: 18, top: 11, width: 18, height: 6 }} />
            <div style={{ ...bar, left: 24, top: 11, width: 6, height: 22 }} />
          </div>

          <div style={{ display: "flex", fontFamily: "Syne", fontSize: 76, letterSpacing: -3, lineHeight: 1, marginTop: 26 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#22d3ee", marginTop: 14 }}>Software Engineer</div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 30 }}>
            {facts.map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#e4e4e7" }}>
                <div style={{ width: 9, height: 9, borderRadius: 9, background: "#818cf8", flexShrink: 0 }} />
                {f}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 34 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 18px",
                borderRadius: 99,
                background: "rgba(16,185,129,0.15)",
                border: "1px solid rgba(52,211,153,0.4)",
                color: "#6ee7b7",
                fontSize: 21,
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 10, background: "#34d399" }} />
              Open to Software Engineering roles
            </div>
            <div style={{ display: "flex", fontSize: 21, color: "#a1a1aa" }}>itay-twito.com</div>
          </div>
        </div>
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
