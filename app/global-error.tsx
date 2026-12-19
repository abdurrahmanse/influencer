"use client";

import { systemPagesContent } from "@/data/site";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { error } = systemPagesContent;
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          padding: "2rem",
          backgroundColor: "#0b0710",
          color: "#fbf6f1",
          fontFamily: '"Rajdhani", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "28rem" }}>
          <h1 style={{ fontSize: "2.25rem", fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>
            {error.title}
          </h1>
          <p style={{ marginTop: "0.75rem", fontSize: "1rem", color: "#b8b0be", lineHeight: 1.6 }}>
            {error.description}
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "2rem",
              padding: "0.75rem 1.75rem",
              borderRadius: "9999px",
              border: "none",
              backgroundColor: "#ff5a3c",
              color: "#ffffff",
              fontSize: "0.9375rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {error.retryLabel}
          </button>
        </div>
      </body>
    </html>
  );
}
