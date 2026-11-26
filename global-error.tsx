"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[ui] global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          display: "grid",
          placeItems: "center",
          background: "#f2ece1",
          color: "#16130f",
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
          padding: "1.5rem",
          textAlign: "center",
        }}
      >
        <div>
          <p
            style={{
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              fontSize: 12,
              fontWeight: 700,
              color: "#ff4a17",
              margin: "0 0 12px",
            }}
          >
            SIDEB
          </p>
          <h1 style={{ fontSize: "clamp(2rem,8vw,3.5rem)", margin: 0, lineHeight: 1 }}>
            That skipped
          </h1>
          <p style={{ maxWidth: 460, margin: "16px auto", lineHeight: 1.6 }}>
            The page could not be rendered. Try again — if it persists, the
            database may still be starting up.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              border: "1.5px solid #16130f",
              background: "#16130f",
              color: "#f2ece1",
              padding: "12px 22px",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
