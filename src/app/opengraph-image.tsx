import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background:
            "radial-gradient(circle at 15% 10%, rgba(8,145,178,0.55), transparent 45%), radial-gradient(circle at 90% 30%, rgba(79,70,229,0.55), transparent 50%), #09090b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, color: "#a1a1aa" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#34d399" }} />
          {profile.status}
        </div>
        <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 0.9, marginTop: 24 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 28, color: "#e4e4e7" }}>
          {`${profile.title} | ${profile.degree}`}
        </div>
      </div>
    ),
    size
  );
}
