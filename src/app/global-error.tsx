"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#03050b",
          color: "#e9f0fb",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2.5rem", margin: "0 0 1rem" }}>The payload went quiet.</h1>
          <p style={{ color: "#aebbd2", maxWidth: "32rem", margin: "0 auto 2rem", lineHeight: 1.6 }}>
            Something went badly wrong while loading Extreme Space Adventures. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              background: "#5fd4c8",
              color: "#031412",
              border: 0,
              borderRadius: 999,
              padding: "0.85rem 1.6rem",
              fontSize: "1rem",
              fontWeight: 600,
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
