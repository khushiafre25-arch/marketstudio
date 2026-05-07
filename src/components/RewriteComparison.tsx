"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CreativeAsset, AudiencePersona } from "@/types";
import { rewriteAsset } from "@/lib/generators";
import { Sparkles } from "lucide-react";

const modes = ["More Mia", "Less Cringe", "More Educational", "More Conversion Focused", "More TikTok Native"];

interface RewriteComparisonProps {
  asset: CreativeAsset;
  personas: AudiencePersona[];
  onApply?: (newCopy: string) => void;
}

export function RewriteComparison({ asset, personas, onApply }: RewriteComparisonProps) {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [result, setResult] = useState<{ original: string; rewritten: string; explanations: string[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleRewrite = async (mode: string) => {
    setSelectedMode(mode);
    setLoading(true);
    setApplied(false);
    await new Promise((r) => setTimeout(r, 1200));
    setResult(rewriteAsset(asset, mode));
    setLoading(false);
  };

  const handleApply = () => {
    if (result) {
      onApply?.(result.rewritten);
      setApplied(true);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <Sparkles className="w-4 h-4" style={{ color: "#c8d96a" }} />
        <h3 className="font-semibold text-sm text-white">Rewrite Using Audience Lab</h3>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>Choose a rewrite mode:</p>
          <div className="flex flex-wrap gap-2">
            {modes.map((mode) => (
              <button
                key={mode}
                onClick={() => handleRewrite(mode)}
                className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                style={
                  selectedMode === mode
                    ? { background: "#c8d96a", color: "#111" }
                    : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }
                }
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-sm" style={{ color: "#c8d96a" }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
              <Sparkles className="w-4 h-4" />
            </motion.div>
            Rewriting for {selectedMode}...
          </div>
        )}

        {result && !loading && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Before</p>
                <div className="rounded-xl p-3 text-xs leading-relaxed whitespace-pre-wrap max-h-40 overflow-y-auto" style={{ background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.5)" }}>
                  {result.original}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "#c8d96a88" }}>After — {selectedMode}</p>
                <div className="rounded-xl p-3 text-xs leading-relaxed whitespace-pre-wrap max-h-40 overflow-y-auto" style={{ background: "rgba(200,217,106,0.06)", color: "rgba(200,217,106,0.9)", border: "1px solid rgba(200,217,106,0.15)" }}>
                  {result.rewritten}
                </div>
              </div>
            </div>

            <div className="rounded-xl p-3" style={{ background: "rgba(240,180,41,0.06)", border: "1px solid rgba(240,180,41,0.12)" }}>
              <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "#f0b429" }}>Why These Changes Were Made</p>
              <ul className="space-y-1.5">
                {result.explanations.map((exp, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "rgba(240,180,41,0.8)" }}>
                    <span className="mt-0.5" style={{ color: "#f0b429" }}>→</span>
                    {exp}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={handleApply}
              disabled={applied}
              className="w-full text-xs font-semibold rounded-lg py-2.5 transition-colors disabled:opacity-70"
              style={{ background: applied ? "rgba(200,217,106,0.3)" : "#c8d96a", color: applied ? "#c8d96a" : "#111" }}
            >
              {applied ? "✓ Rewrite Applied" : "Apply This Rewrite"}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
