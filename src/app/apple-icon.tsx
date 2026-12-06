import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same "IT" mark as icon.svg, for iOS home screens. */
export default function AppleIcon() {
  const bar = { position: "absolute" as const, background: "#fff", borderRadius: 4 };
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(135deg, #22d3ee, #6366f1)",
        }}
      >
        <div style={{ ...bar, left: 37, top: 45, width: 25, height: 90 }} />
        <div style={{ ...bar, left: 73, top: 45, width: 73, height: 24 }} />
        <div style={{ ...bar, left: 97, top: 45, width: 25, height: 90 }} />
      </div>
    ),
    size
  );
}
