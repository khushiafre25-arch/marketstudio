"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { BrandRuleCard } from "@/components/BrandRuleCard";
import { useAppStore } from "@/store/appStore";
import { mockBrandDNA } from "@/lib/mockData/mockBrandDNA";
import { mockPersonas } from "@/lib/mockData/mockPersonas";
import { mockTrendSignals } from "@/lib/mockData/mockTrendSignals";
import { mockCampaigns } from "@/lib/mockData/mockCampaigns";
import { mockAssets } from "@/lib/mockData/mockAssets";
import { Dna, Link2, RotateCcw, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BrandPage() {
  const { brandDNA, setBrandDNA, setPersonas, setTrendSignals, setCampaigns, setAssets } = useAppStore();

  useEffect(() => {
    if (!brandDNA) {
      setBrandDNA(mockBrandDNA);
      setPersonas(mockPersonas);
      setTrendSignals(mockTrendSignals);
      setCampaigns(mockCampaigns);
      setAssets(mockAssets);
    }
  }, [brandDNA, setBrandDNA, setPersonas, setTrendSignals, setCampaigns, setAssets]);

  const dna = brandDNA || mockBrandDNA;

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-8 py-10">
        {/* Page heading — Pomelli style: centered, italic serif, icon above */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <Dna className="w-10 h-10" style={{ color: "rgba(255,255,255,0.5)" }} />
          </div>
          <h1
            className="text-4xl italic font-light mb-3"
            style={{ fontFamily: "var(--font-cormorant)", color: "white" }}
          >
            Your Business DNA
          </h1>
          <p className="text-sm leading-relaxed max-w-md mx-auto" style={{ color: "rgba(255,255,255,0.45)" }}>
            Here is a snapshot of your business that we'll use to create social media campaigns. Feel free to edit this at any time.
          </p>
        </div>

        {/* Brand name card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-8 mb-4"
          style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <h2 className="text-3xl font-semibold text-white mb-3" style={{ fontFamily: "var(--font-inter)" }}>
            {dna.brandName}
          </h2>
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
            <a
              href={`https://${dna.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm transition-colors hover:underline"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              https://www.{dna.website}/
            </a>
          </div>
        </motion.div>

        {/* Logo + Fonts row */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="rounded-2xl p-8 flex items-center justify-center"
            style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)", minHeight: 160 }}
          >
            <div className="text-center">
              <div
                className="text-4xl font-bold tracking-tight mb-2"
                style={{ color: "rgba(255,255,255,0.15)", fontFamily: "var(--font-inter)" }}
              >
                {dna.brandName.toLowerCase()}
              </div>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>Logo</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl p-8"
            style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-sm font-medium mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Fonts</p>
            <div className="flex flex-col items-center justify-center">
              <div
                className="text-5xl font-light mb-1"
                style={{ color: "#c8d96a", fontFamily: "var(--font-cormorant)" }}
              >
                Aa
              </div>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{dna.typographyStyle}</p>
            </div>
          </motion.div>
        </div>

        {/* Colors */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="rounded-2xl p-8 mb-4"
          style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-sm font-medium mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>Colors</p>
          <div className="flex items-center gap-8 justify-center flex-wrap">
            {dna.colorPalette.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                className="flex flex-col items-center gap-2"
              >
                {/* Sphere-style swatch */}
                <div
                  className="w-16 h-16 rounded-full"
                  style={{
                    background: `radial-gradient(circle at 35% 35%, ${c.hex}ee, ${c.hex}88)`,
                    boxShadow: `0 8px 24px ${c.hex}44`,
                  }}
                />
                <p className="text-xs font-medium text-white">{c.name}</p>
                <p className="text-[10px] font-mono" style={{ color: "rgba(255,255,255,0.3)" }}>{c.hex}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tone + Products row */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="rounded-2xl p-6"
            style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-sm font-medium mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Tone of Voice</p>
            <div className="flex flex-wrap gap-2">
              {dna.toneOfVoice.map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1 rounded-full capitalize font-medium"
                  style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.7)" }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-4">
              <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Visual Style</p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{dna.visualStyle}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="rounded-2xl p-6"
            style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-sm font-medium mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Core Products</p>
            <div className="space-y-2">
              {dna.coreProducts.map((p) => (
                <div key={p} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#c8d96a" }} />
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>{p}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Audience Hypotheses */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-6 mb-4"
          style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
              Audience Hypotheses
            </p>
            <Link
              href="/audience"
              className="flex items-center gap-1 text-xs font-medium transition-colors"
              style={{ color: "#c8d96a" }}
            >
              <Users className="w-3 h-3" /> Open Audience Lab <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-2">
            {dna.audienceHypotheses.map((h) => (
              <div key={h} className="flex items-start gap-2">
                <span className="mt-0.5 text-xs" style={{ color: "#c8d96a" }}>→</span>
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{h}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Brand Rules */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="rounded-2xl p-6"
          style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>Brand Rules</p>
            <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>Click lock to lock/unlock</span>
          </div>
          <div className="space-y-2">
            {dna.brandRules.map((rule) => (
              <BrandRuleCard key={rule.id} rule={rule} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom-right reset button — matches Pomelli */}
      <div className="fixed bottom-6 right-6">
        <button
          className="flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg"
          style={{ background: "#c8d96a", color: "#111" }}
          onClick={() => {
            setBrandDNA(mockBrandDNA);
          }}
        >
          <RotateCcw className="w-4 h-4" />
          Reset Business DNA
        </button>
      </div>
    </AppShell>
  );
}
