import Link from "next/link";
import { Zap } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#1a1a1a" }}>
      <div className="text-center max-w-md px-6">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ background: "rgba(200,217,106,0.1)" }}
        >
          <Zap className="w-6 h-6" style={{ color: "#c8d96a" }} />
        </div>
        <h2
          className="text-2xl italic font-light mb-2"
          style={{ fontFamily: "var(--font-cormorant)", color: "white" }}
        >
          Page not found
        </h2>
        <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.4)" }}>
          This page doesn't exist or was moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
          style={{ background: "#c8d96a", color: "#111" }}
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
