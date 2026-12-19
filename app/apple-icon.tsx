import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 42,
          background: "linear-gradient(135deg, #ff5a3c 0%, #ff9f1c 48%, #8b5cf6 100%)",
          color: "#ffffff",
          fontSize: 78,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {site.initials}
      </div>
    ),
    { ...size },
  );
}
