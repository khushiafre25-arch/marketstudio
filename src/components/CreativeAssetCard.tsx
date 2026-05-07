"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CreativeAsset } from "@/types";
import { ScoreBadge } from "./ScoreBadge";
import { Users, Sparkles, Copy, ArrowRight, Check } from "lucide-react";
import Link from "next/link";

const typeLabels: Record<string, string> = {
  instagram: "Instagram",
  tiktok: "TikTok",
  meta_ad: "Meta Ad",
  email: "Email",
  website_hero: "Website Hero",
  product_image: "Product Visual",
};

interface CreativeAssetCardProps {
  asset: CreativeAsset;
  index?: number;
  charLimit?: number;
  onSave?: (copy: string) => void;
}

export function CreativeAssetCard({ asset, index = 0, charLimit, onSave }: CreativeAssetCardProps) {
  const [editCopy, setEditCopy] = useState(asset.copy);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const dirty = editCopy !== asset.copy;

  const handleCopy = () => {
    navigator.clipboard.writeText(editCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleSave = () => {
    onSave?.(editCopy);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const overLimit = charLimit !== undefined && editCopy.length > charLimit;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="rounded-2xl overflow-hidden"
      style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="px-5 pt-4 pb-3 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="flex items-center gap-2">
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
            style={{ background: "rgba(200,217,106,0.12)", color: "#c8d96a" }}
          >
            {typeLabels[asset.type]}
          </span>
          <h3 className="text-sm font-medium truncate max-w-[200px]" style={{ color: "rgba(255,255,255,0.7)" }}>
            {asset.title.split(" — ")[0]}
          </h3>
        </div>
        <button onClick={handleCopy} className="text-xs flex items-center gap-1 transition-colors" style={{ color: "rgba(255,255,255,0.3)" }}>
          <Copy className="w-3.5 h-3.5" />
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>Copy</p>
            <span className="text-[9px]" style={{ color: overLimit ? "#ef4444" : "rgba(255,255,255,0.2)" }}>
              {editCopy.length}{charLimit ? ` / ${charLimit}` : ""}
            </span>
          </div>
          <textarea
            value={editCopy}
            onChange={(e) => { setEditCopy(e.target.value); setSaved(false); }}
            rows={6}
            className="w-full text-xs rounded-xl border p-3 resize-none outline-none leading-relaxed"
            style={{
              background: "rgba(255,255,255,0.03)",
              borderColor: overLimit ? "rgba(239,68,68,0.35)" : dirty ? "rgba(200,217,106,0.25)" : "rgba(255,255,255,0.07)",
              color: "rgba(255,255,255,0.75)",
            }}
          />
          {dirty && (
            <button
              onClick={handleSave}
              className="mt-1.5 w-full text-xs font-semibold rounded-lg py-1.5 flex items-center justify-center gap-1.5 transition-all"
              style={saved ? { background: "rgba(200,217,106,0.12)", color: "#c8d96a" } : { background: "rgba(200,217,106,0.2)", color: "#c8d96a" }}
            >
              {saved ? <><Check className="w-3 h-3" /> Saved</> : "Save changes"}
            </button>
          )}
        </div>

        <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.03)" }}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Visual Concept</p>
          <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{asset.visualConcept}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <ScoreBadge score={asset.brandConsistencyScore} label="Brand" variant="ring" />
          <ScoreBadge score={asset.audienceResonanceScore} label="Audience" variant="ring" />
          <ScoreBadge score={asset.ctaQualityScore} label="CTA" variant="ring" />
        </div>

        <div className="flex gap-2 pt-1">
          <Link
            href="/simulations"
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium rounded-lg px-3 py-2 transition-colors"
            style={{ background: "rgba(200,217,106,0.1)", color: "#c8d96a" }}
          >
            <Users className="w-3 h-3" /> Test with Living Personas
          </Link>
        </div>

        <Link
          href="/audience"
          className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold rounded-lg px-3 py-2.5 transition-all"
          style={{ background: "#c8d96a", color: "#111" }}
        >
          <Sparkles className="w-3 h-3" /> Rewrite using Audience Lab <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </motion.div>
  );
}
