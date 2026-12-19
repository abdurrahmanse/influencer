import { ImageResponse } from "next/og";
import { headlineStats, site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.tagline}`;

/** Branded OpenGraph social card generated at build time with zero external font fetches. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 18% 20%, rgba(255,90,60,0.42), transparent 52%), radial-gradient(circle at 82% 28%, rgba(139,92,246,0.4), transparent 50%), radial-gradient(circle at 52% 90%, rgba(20,184,166,0.28), transparent 52%), #0b0710",
          color: "#f6f0fa",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "rgba(246,240,250,0.72)",
          }}
        >
          <span>{site.handle}</span>
          <span>{site.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.0, letterSpacing: "-0.04em" }}>
            {site.name}
          </div>
          <div style={{ fontSize: 34, color: "#ff9f1c", fontWeight: 500 }}>{site.tagline}</div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 48,
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 32,
          }}
        >
          {headlineStats.map((stat) => (
            <div key={stat.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span style={{ fontSize: 44, fontWeight: 700, color: "#ffffff" }}>
                {stat.value}
                {stat.suffix}
              </span>
              <span
                style={{
                  fontSize: 16,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(246,240,250,0.68)",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
