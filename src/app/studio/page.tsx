"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { CreativeAssetCard } from "@/components/CreativeAssetCard";
import { RewriteComparison } from "@/components/RewriteComparison";
import { MediaPreview } from "@/components/MediaPreview";
import { useAppStore } from "@/store/appStore";
import { mockBrandDNA } from "@/lib/mockData/mockBrandDNA";
import { mockCampaigns } from "@/lib/mockData/mockCampaigns";
import { mockPersonas } from "@/lib/mockData/mockPersonas";
import { mockTrendSignals } from "@/lib/mockData/mockTrendSignals";
import { mockAssets } from "@/lib/mockData/mockAssets";
import { Palette, ChevronDown, LayoutGrid, Sparkles, ExternalLink } from "lucide-react";
import { CreativeAsset } from "@/types";
import Link from "next/link";

const typeFilters = ["All", "instagram", "tiktok", "meta_ad", "email", "website_hero"];
const typeLabels: Record<string, string> = {
  All: "All", instagram: "Instagram", tiktok: "TikTok", meta_ad: "Meta Ad",
  email: "Email", website_hero: "Website Hero",
};
const platformCharLimits: Record<string, number> = {
  instagram: 2200, tiktok: 150, meta_ad: 125, email: 9999,
  website_hero: 300, product_image: 200,
};

type Tab = "assets" | "preview";

export default function StudioPage() {
  const {
    assets, campaigns, personas,
    setBrandDNA, setCampaigns, setPersonas, setTrendSignals, setAssets,
    updateAsset,
  } = useAppStore();

  const [tab, setTab] = useState<Tab>("assets");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedAsset, setSelectedAsset] = useState<CreativeAsset | null>(null);
  const [showRewrite, setShowRewrite] = useState(false);
  const [previewCampaignId, setPreviewCampaignId] = useState<string>("all");

  useEffect(() => {
    if (assets.length === 0) {
      setBrandDNA(mockBrandDNA);
      setCampaigns(mockCampaigns);
      setPersonas(mockPersonas);
      setTrendSignals(mockTrendSignals);
      setAssets(mockAssets);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const displayAssets    = assets.length > 0 ? assets : mockAssets;
  const displayPersonas  = personas.length > 0 ? personas : mockPersonas;
  const displayCampaigns = campaigns.length > 0 ? campaigns : mockCampaigns;
  const filtered = selectedType === "All" ? displayAssets : displayAssets.filter((a) => a.type === selectedType);
  const previewAssets = previewCampaignId === "all"
    ? displayAssets
    : displayAssets.filter((a) => a.campaignId === previewCampaignId);

  const handleApplyRewrite = (newCopy: string) => {
    if (!selectedAsset) return;
    updateAsset(selectedAsset.id, { copy: newCopy });
    setSelectedAsset({ ...selectedAsset, copy: newCopy });
  };

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Palette className="w-10 h-10" style={{ color: "rgba(255,255,255,0.5)" }} />
          </div>
          <h1 className="text-4xl italic font-light mb-3" style={{ fontFamily: "var(--font-cormorant)", color: "white" }}>
            Creative Studio
          </h1>
          <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>
            Build, preview, and refine campaign assets
          </p>

          {/* Tab bar */}
          <div className="inline-flex rounded-xl p-1 gap-1" style={{ background: "rgba(255,255,255,0.05)" }}>
            {([ ["assets", "Assets", <LayoutGrid key="a" className="w-3.5 h-3.5" />], ["preview", "Campaign Preview", <Sparkles key="p" className="w-3.5 h-3.5" />] ] as const).map(([id, label, icon]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all"
                style={tab === id ? { background: "#c8d96a", color: "#111" } : { color: "rgba(255,255,255,0.4)" }}
              >
                {icon}{label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* ── Assets tab ── */}
          {tab === "assets" && (
            <motion.div key="assets" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex gap-6">
                <div className="flex-1 min-w-0">
                  <div className="flex gap-2 flex-wrap mb-6">
                    {typeFilters.map((t) => (
                      <button key={t} onClick={() => setSelectedType(t)}
                        className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                        style={selectedType === t ? { background: "#c8d96a", color: "#111" } : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}>
                        {typeLabels[t] ?? t}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {filtered.map((asset, i) => (
                      <div key={asset.id}
                        onClick={() => { setSelectedAsset(asset); setShowRewrite(false); }}
                        className="cursor-pointer transition-all"
                        style={{ outline: selectedAsset?.id === asset.id ? "2px solid rgba(200,217,106,0.4)" : "none", borderRadius: 16 }}
                      >
                        <CreativeAssetCard
                          asset={asset}
                          index={i}
                          charLimit={platformCharLimits[asset.type]}
                          onSave={(copy) => updateAsset(asset.id, { copy })}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right panel */}
                <div className="w-72 flex-shrink-0 space-y-4">
                  <div className="rounded-2xl p-5" style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>Score Overview</p>
                    <div className="space-y-3">
                      {filtered.slice(0, 4).map((asset) => (
                        <div key={asset.id}>
                          <p className="text-xs font-medium truncate mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>
                            {asset.title.split(" — ")[0]}
                          </p>
                          <div className="grid grid-cols-3 gap-1">
                            {[
                              { label: "Brand",    value: asset.brandConsistencyScore },
                              { label: "Audience", value: asset.audienceResonanceScore },
                              { label: "CTA",      value: asset.ctaQualityScore },
                            ].map((s) => (
                              <div key={s.label}>
                                <p className="text-[9px] mb-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>{s.label}</p>
                                <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                                  <div className="h-full rounded-full" style={{ width: `${s.value}%`, background: s.value >= 85 ? "#c8d96a" : s.value >= 70 ? "#f0b429" : "#ef4444" }} />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedAsset && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                      {/* Mini media preview */}
                      <div className="rounded-2xl p-4 flex flex-col items-center gap-3 overflow-hidden" style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}>
                        <p className="text-[10px] font-bold uppercase tracking-widest self-start" style={{ color: "rgba(255,255,255,0.3)" }}>
                          Preview · {typeLabels[selectedAsset.type] ?? selectedAsset.type}
                        </p>
                        <div style={{ transform: "scale(0.68)", transformOrigin: "top center", marginBottom: "-60px" }}>
                          <MediaPreview asset={selectedAsset} />
                        </div>
                      </div>

                      <button
                        onClick={() => setShowRewrite(!showRewrite)}
                        className="w-full flex items-center justify-between text-xs font-medium px-4 py-3 rounded-xl transition-colors"
                        style={{ background: "rgba(200,217,106,0.08)", color: "#c8d96a", border: "1px solid rgba(200,217,106,0.15)" }}
                      >
                        Rewrite with Audience Lab
                        <ChevronDown className={`w-4 h-4 transition-transform ${showRewrite ? "rotate-180" : ""}`} />
                      </button>
                      {showRewrite && (
                        <RewriteComparison asset={selectedAsset} personas={displayPersonas} onApply={handleApplyRewrite} />
                      )}

                      <Link href="/simulations"
                        className="w-full flex items-center justify-between text-xs font-medium px-4 py-3 rounded-xl transition-colors"
                        style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.08)" }}
                      >
                        Test with Living Personas
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                    </motion.div>
                  )}

                  <div className="rounded-2xl p-4" style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>Brand Compliance</p>
                    {[
                      { label: "Tone consistency",   score: 94 },
                      { label: "Brand rules",         score: 88 },
                      { label: "Audience alignment",  score: 81 },
                    ].map((item) => (
                      <div key={item.label} className="mb-2 last:mb-0">
                        <div className="flex justify-between mb-0.5">
                          <span className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{item.label}</span>
                          <span className="text-xs font-medium" style={{ color: "#c8d96a" }}>{item.score}</span>
                        </div>
                        <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                          <div className="h-full rounded-full" style={{ width: `${item.score}%`, background: "#c8d96a" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Campaign Preview tab ── */}
          {tab === "preview" && (
            <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Campaign filter */}
              <div className="flex items-center gap-3 mb-8 flex-wrap">
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>Campaign</p>
                <div className="flex gap-2 flex-wrap">
                  <button onClick={() => setPreviewCampaignId("all")}
                    className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                    style={previewCampaignId === "all" ? { background: "#c8d96a", color: "#111" } : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}>
                    All
                  </button>
                  {displayCampaigns.map((c) => (
                    <button key={c.id} onClick={() => setPreviewCampaignId(c.id)}
                      className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                      style={previewCampaignId === c.id ? { background: "#c8d96a", color: "#111" } : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}>
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview cards */}
              <div className="space-y-10">
                {previewAssets.map((asset, i) => (
                  <motion.div key={asset.id}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    className="rounded-2xl overflow-hidden"
                    style={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    {/* Card header */}
                    <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full" style={{ background: "rgba(200,217,106,0.12)", color: "#c8d96a" }}>
                          {typeLabels[asset.type] ?? asset.type}
                        </span>
                        <h3 className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>{asset.title}</h3>
                      </div>
                      <div className="flex items-center gap-4">
                        {[
                          { label: "Brand",    value: asset.brandConsistencyScore },
                          { label: "Audience", value: asset.audienceResonanceScore },
                          { label: "CTA",      value: asset.ctaQualityScore },
                        ].map((s) => (
                          <div key={s.label} className="text-center">
                            <p className="text-[8px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.25)" }}>{s.label}</p>
                            <p className="text-xs font-bold" style={{ color: s.value >= 85 ? "#c8d96a" : s.value >= 70 ? "#f0b429" : "#ef4444" }}>{s.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Two-column */}
                    <div className="flex">
                      {/* Visual */}
                      <div className="flex-1 flex items-start justify-center py-10 px-8 min-h-[360px]" style={{ background: "rgba(0,0,0,0.25)", borderRight: "1px solid rgba(255,255,255,0.04)" }}>
                        <MediaPreview asset={asset} />
                      </div>

                      {/* Copy + info */}
                      <div className="w-80 flex-shrink-0 p-6 space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>Copy</p>
                            <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.2)" }}>
                              {asset.copy.length} / {platformCharLimits[asset.type] ?? "∞"}
                            </span>
                          </div>
                          <div className="rounded-xl p-3 text-xs leading-relaxed whitespace-pre-wrap max-h-52 overflow-y-auto" style={{ background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.06)" }}>
                            {asset.copy}
                          </div>
                        </div>

                        <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.02)" }}>
                          <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.25)" }}>Visual Direction</p>
                          <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{asset.visualConcept}</p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {asset.tags.map((tag) => (
                            <span key={tag} className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)" }}>
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex gap-2 pt-1">
                          <button
                            onClick={() => { setTab("assets"); setSelectedAsset(asset); setShowRewrite(true); }}
                            className="flex-1 text-xs font-medium py-2 rounded-lg transition-colors"
                            style={{ background: "rgba(200,217,106,0.08)", color: "#c8d96a", border: "1px solid rgba(200,217,106,0.15)" }}
                          >
                            Rewrite
                          </button>
                          <Link href="/simulations"
                            className="flex-1 text-xs font-medium py-2 rounded-lg text-center transition-colors"
                            style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.45)" }}
                          >
                            Simulate
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppShell>
  );
}
