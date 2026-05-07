"use client";
import { AppShell } from "@/components/AppShell";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-8 py-10">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <Settings className="w-10 h-10" style={{ color: "rgba(255,255,255,0.5)" }} />
          </div>
          <h1 className="text-4xl italic font-light" style={{ fontFamily: "var(--font-cormorant)", color: "white" }}>
            Settings
          </h1>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl p-6" style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}>
            <h3 className="text-sm font-semibold text-white mb-3">API Connections</h3>
            <p className="text-sm mb-4 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
              This prototype uses mock data. Connect real endpoints to power live Brand DNA analysis, campaign generation, and trend signal fetching.
            </p>
            <div className="space-y-2">
              {[
                { label: "Brand DNA API", endpoint: "POST /api/brand-dna" },
                { label: "Campaign Generator", endpoint: "POST /api/campaigns" },
                { label: "Persona Engine", endpoint: "POST /api/personas" },
                { label: "Trend Signal Feed", endpoint: "GET /api/trends" },
                { label: "Campaign Simulator", endpoint: "POST /api/simulate" },
                { label: "Asset Rewriter", endpoint: "POST /api/rewrite" },
              ].map((api) => (
                <div
                  key={api.label}
                  className="flex items-center justify-between p-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <div>
                    <p className="text-sm font-medium text-white">{api.label}</p>
                    <p className="text-[10px] font-mono" style={{ color: "rgba(255,255,255,0.35)" }}>{api.endpoint}</p>
                  </div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full"
                    style={{ background: "rgba(240,180,41,0.12)", color: "#f0b429" }}
                  >
                    mock
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-6" style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}>
            <h3 className="text-sm font-semibold text-white mb-3">About This Prototype</h3>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
              MarketStudio is a PM prototype for the "Living Audience Personas" feature. All data is deterministic mock data.
              Replace generator functions in{" "}
              <code className="font-mono px-1.5 py-0.5 rounded text-xs" style={{ background: "rgba(255,255,255,0.06)", color: "#c8d96a" }}>
                /lib/generators
              </code>{" "}
              with real API calls to ship.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
