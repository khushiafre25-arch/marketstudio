"use client";
import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ background: "#1a1a1a", margin: 0, fontFamily: "sans-serif" }}>
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center", maxWidth: 400, padding: "0 24px" }}>
            <div style={{ width: 48, height: 48, borderRadius: 16, background: "rgba(239,68,68,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <AlertTriangle style={{ width: 24, height: 24, color: "#ef4444" }} />
            </div>
            <h2 style={{ color: "white", fontSize: 24, fontWeight: 300, margin: "0 0 8px" }}>
              Something went wrong
            </h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, margin: "0 0 24px" }}>
              {error.message || "A critical error occurred."}
            </p>
            <button
              onClick={reset}
              style={{ background: "#c8d96a", color: "#111", border: "none", borderRadius: 12, padding: "8px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
