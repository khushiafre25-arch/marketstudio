"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreativeAsset } from "@/types";
import { Sparkles, RefreshCw, Heart, MessageCircle, Send, Bookmark, MoreHorizontal, ThumbsUp, Share2, ChevronRight, Globe } from "lucide-react";

// ── Lumi brand palette ───────────────────────────────────────────────────────
const SAGE   = "#8FAF8F";
const CREAM  = "#F5F0E8";
const BLUSH  = "#E8C5B0";
const CHALK  = "#2D2D2D";

const platformGradients: Record<string, string> = {
  instagram:    `linear-gradient(135deg, ${SAGE}cc, ${CREAM}ee, ${BLUSH}aa)`,
  tiktok:       `linear-gradient(160deg, #1a1a2e 0%, ${CHALK} 40%, #2d1f3d 100%)`,
  meta_ad:      `linear-gradient(135deg, ${BLUSH}bb, ${CREAM}ff, ${SAGE}88)`,
  email:        `linear-gradient(160deg, ${SAGE}55, ${CREAM}ff)`,
  website_hero: `linear-gradient(135deg, ${CREAM}ff 0%, ${SAGE}44 60%, ${BLUSH}33 100%)`,
  product_image:`linear-gradient(135deg, ${CREAM}ff, ${BLUSH}66)`,
};

function headline(copy: string): string {
  return copy.split("\n")[0].replace(/^(Subject:|POV:|→|✓)\s*/i, "").slice(0, 55);
}
function subline(copy: string): string {
  const lines = copy.split("\n").filter(Boolean);
  return (lines[1] ?? lines[0]).replace(/^(→|✓|\d+\.)\s*/, "").slice(0, 70);
}

// ── Platform mockups ─────────────────────────────────────────────────────────

function InstagramMockup({ asset, generated }: { asset: CreativeAsset; generated: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden select-none" style={{ background: "#fff", width: 280, boxShadow: "0 8px 40px rgba(0,0,0,0.35)" }}>
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0" style={{ background: SAGE }}>L</div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-bold text-gray-900">lumiskincare</p>
          {generated && <p className="text-[9px] text-gray-400">Sponsored</p>}
        </div>
        <MoreHorizontal className="w-4 h-4 text-gray-400" />
      </div>

      {/* Image area */}
      <div className="relative" style={{ aspectRatio: "1/1", background: platformGradients.instagram }}>
        {generated ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
            <div className="w-10 h-10 rounded-full mb-3 flex items-center justify-center" style={{ background: "rgba(255,255,255,0.25)" }}>
              <span className="text-xl">🌿</span>
            </div>
            <p className="text-[13px] font-semibold leading-tight mb-1" style={{ color: CHALK }}>{headline(asset.copy)}</p>
            <p className="text-[10px] leading-tight" style={{ color: CHALK + "99" }}>{subline(asset.copy)}</p>
            <div className="absolute bottom-3 right-3 text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.6)", color: CHALK }}>
              lumi
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
            <p className="text-[9px] font-medium leading-relaxed" style={{ color: CHALK + "88" }}>{asset.visualConcept}</p>
          </div>
        )}
        {generated && (
          <div className="absolute top-2 left-2 text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full flex items-center gap-0.5" style={{ background: "rgba(0,0,0,0.3)", color: "rgba(255,255,255,0.9)" }}>
            <Sparkles className="w-2 h-2" /> AI
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-3 py-2">
        <div className="flex items-center gap-3 mb-2">
          <Heart className="w-5 h-5 text-gray-700" />
          <MessageCircle className="w-5 h-5 text-gray-700" />
          <Send className="w-5 h-5 text-gray-700" />
          <Bookmark className="w-5 h-5 ml-auto text-gray-700" />
        </div>
        <p className="text-[11px] font-bold text-gray-900 mb-1">2,847 likes</p>
        <p className="text-[10px] text-gray-600 line-clamp-2">
          <span className="font-bold text-gray-900">lumiskincare </span>
          {headline(asset.copy)}
        </p>
      </div>
    </div>
  );
}

function TikTokMockup({ asset, generated }: { asset: CreativeAsset; generated: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden select-none relative" style={{ background: "#000", width: 175, height: 310, boxShadow: "0 8px 40px rgba(0,0,0,0.5)" }}>
      {/* Background */}
      <div className="absolute inset-0" style={{ background: platformGradients.tiktok }} />

      {generated && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <div className="w-8 h-8 rounded-full mb-2 flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <span className="text-base">🌿</span>
          </div>
          <p className="text-[11px] font-semibold leading-tight text-white mb-1">{headline(asset.copy)}</p>
        </div>
      )}
      {!generated && (
        <div className="absolute inset-0 flex items-center justify-center p-5 text-center">
          <p className="text-[9px] leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{asset.visualConcept}</p>
        </div>
      )}

      {/* Right-side buttons */}
      <div className="absolute right-2 bottom-20 flex flex-col items-center gap-4">
        {[
          { icon: <Heart className="w-4 h-4" />, label: "82.3k" },
          { icon: <MessageCircle className="w-4 h-4" />, label: "1.2k" },
          { icon: <Share2 className="w-4 h-4" />, label: "942" },
        ].map((b, i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <div className="text-white opacity-80">{b.icon}</div>
            <span className="text-[8px] text-white opacity-60">{b.label}</span>
          </div>
        ))}
      </div>

      {/* Bottom caption */}
      <div className="absolute bottom-0 left-0 right-0 p-3" style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 100%)" }}>
        <p className="text-[9px] font-bold text-white mb-0.5">@lumiskincare</p>
        <p className="text-[8px] text-white opacity-80 line-clamp-2">{headline(asset.copy)}</p>
      </div>

      {/* TikTok header */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-3 py-2">
        <span className="text-[9px] text-white opacity-60">Following</span>
        <span className="text-[9px] font-bold text-white">For You</span>
        <span className="text-[9px] text-white opacity-60">LIVE</span>
      </div>

      {generated && (
        <div className="absolute top-8 left-2 text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full flex items-center gap-0.5" style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)" }}>
          <Sparkles className="w-2 h-2" /> AI
        </div>
      )}
    </div>
  );
}

function MetaAdMockup({ asset, generated }: { asset: CreativeAsset; generated: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden select-none" style={{ background: "#fff", width: 280, boxShadow: "0 8px 40px rgba(0,0,0,0.35)" }}>
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0" style={{ background: SAGE }}>L</div>
        <div className="flex-1">
          <p className="text-[11px] font-bold text-gray-900">Lumi Skincare</p>
          <p className="text-[9px] text-gray-400 flex items-center gap-1">Sponsored · <Globe className="w-2.5 h-2.5" /></p>
        </div>
        <MoreHorizontal className="w-4 h-4 text-gray-400" />
      </div>

      {/* Ad copy preview */}
      <div className="px-3 pb-2">
        <p className="text-[11px] text-gray-700 line-clamp-2">{headline(asset.copy)}</p>
      </div>

      {/* Image */}
      <div className="relative" style={{ aspectRatio: "1.91/1", background: platformGradients.meta_ad }}>
        {generated ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
            <div className="flex gap-2 mb-3">
              {["Derm-developed", "Fragrance-free", "Sensitive-safe"].map((tag) => (
                <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: "rgba(255,255,255,0.7)", color: CHALK }}>
                  ✓ {tag}
                </span>
              ))}
            </div>
            <p className="text-[13px] font-semibold" style={{ color: CHALK }}>{headline(asset.copy)}</p>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
            <p className="text-[9px]" style={{ color: CHALK + "88" }}>{asset.visualConcept}</p>
          </div>
        )}
        {generated && (
          <div className="absolute top-2 left-2 text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full flex items-center gap-0.5" style={{ background: "rgba(255,255,255,0.6)", color: CHALK }}>
            <Sparkles className="w-2 h-2" /> AI
          </div>
        )}
      </div>

      {/* CTA row */}
      <div className="flex items-center justify-between px-3 py-2.5" style={{ borderTop: "1px solid #f0f0f0" }}>
        <div>
          <p className="text-[9px] text-gray-400 uppercase tracking-wide">lumiskincare.com</p>
          <p className="text-[11px] font-bold text-gray-900 leading-tight">{subline(asset.copy)}</p>
        </div>
        <button className="text-[10px] font-bold px-3 py-1.5 rounded-md text-white flex-shrink-0" style={{ background: "#1877F2" }}>
          Shop Now
        </button>
      </div>

      {/* Engagement row */}
      <div className="flex items-center gap-4 px-3 py-2" style={{ borderTop: "1px solid #f0f0f0" }}>
        <button className="flex items-center gap-1 text-[10px] text-gray-500"><ThumbsUp className="w-3.5 h-3.5" /> Like</button>
        <button className="flex items-center gap-1 text-[10px] text-gray-500"><MessageCircle className="w-3.5 h-3.5" /> Comment</button>
        <button className="flex items-center gap-1 text-[10px] text-gray-500"><Share2 className="w-3.5 h-3.5" /> Share</button>
      </div>
    </div>
  );
}

function EmailMockup({ asset, generated }: { asset: CreativeAsset; generated: boolean }) {
  const subject = asset.copy.match(/Subject:\s*(.+)/)?.[1] ?? headline(asset.copy);
  const preview = asset.copy.match(/Preview:\s*(.+)/)?.[1] ?? subline(asset.copy);
  const bodyLines = asset.copy.split("\n").filter((l) => !l.startsWith("Subject:") && !l.startsWith("Preview:") && l.trim()).slice(0, 6);

  return (
    <div className="rounded-2xl overflow-hidden select-none" style={{ background: "#fff", width: 280, boxShadow: "0 8px 40px rgba(0,0,0,0.35)" }}>
      {/* Email client header */}
      <div className="px-3 py-2" style={{ background: "#f8f8f8", borderBottom: "1px solid #e8e8e8" }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-5 h-5 rounded-full text-[8px] font-bold text-white flex items-center justify-center flex-shrink-0" style={{ background: SAGE }}>L</div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-gray-900 truncate">{subject}</p>
            <p className="text-[8px] text-gray-400 truncate">{preview}</p>
          </div>
        </div>
        <p className="text-[8px] text-gray-400">From: Lumi Skincare &lt;hello@lumiskincare.com&gt;</p>
      </div>

      {/* Hero image */}
      <div className="relative h-20" style={{ background: platformGradients.email }}>
        {generated ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-[9px] font-bold" style={{ color: CHALK }}>LUMI</p>
              <p className="text-[8px]" style={{ color: CHALK + "77" }}>skincare</p>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <p className="text-[8px] text-center" style={{ color: CHALK + "66" }}>{asset.visualConcept.slice(0, 80)}</p>
          </div>
        )}
        {generated && <div className="absolute top-1.5 right-1.5 text-[7px] font-bold uppercase tracking-widest px-1 py-0.5 rounded-full flex items-center gap-0.5" style={{ background: "rgba(255,255,255,0.6)", color: CHALK }}><Sparkles className="w-2 h-2" /> AI</div>}
      </div>

      {/* Email body */}
      <div className="px-3 py-3 space-y-1.5">
        {bodyLines.slice(0, 4).map((line, i) => (
          <p key={i} className="text-[9px] leading-relaxed" style={{ color: i === 0 ? "#1a1a1a" : "#555", fontWeight: i === 0 ? "600" : "400" }}>
            {line.slice(0, 60)}
          </p>
        ))}
        <div className="pt-1">
          <button className="text-[10px] font-bold px-4 py-1.5 rounded-md text-white w-full" style={{ background: SAGE }}>
            Shop the Recovery Kit →
          </button>
        </div>
      </div>
    </div>
  );
}

function WebsiteHeroMockup({ asset, generated }: { asset: CreativeAsset; generated: boolean }) {
  const copyLines = asset.copy.split("\n").filter(Boolean);
  const h1 = copyLines[0] ?? "";
  const h2 = copyLines[1] ?? "";
  const cta = copyLines.find((l) => l.includes("→")) ?? "Build your routine →";

  return (
    <div className="rounded-2xl overflow-hidden select-none" style={{ width: 320, boxShadow: "0 8px 40px rgba(0,0,0,0.35)" }}>
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: "#f0f0f0", borderBottom: "1px solid #ddd" }}>
        <div className="w-2 h-2 rounded-full bg-red-400" />
        <div className="w-2 h-2 rounded-full bg-yellow-400" />
        <div className="w-2 h-2 rounded-full bg-green-400" />
        <div className="flex-1 mx-3 bg-white rounded text-[9px] text-gray-400 px-2 py-0.5 text-center">lumiskincare.com</div>
      </div>

      {/* Nav */}
      <div className="flex items-center justify-between px-4 py-2" style={{ background: CREAM }}>
        <span className="text-[10px] font-bold" style={{ color: CHALK }}>LUMI</span>
        <div className="flex gap-3">
          {["Shop", "About", "Journal"].map((item) => (
            <span key={item} className="text-[8px]" style={{ color: CHALK + "77" }}>{item}</span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <div className="relative px-6 py-8" style={{ background: platformGradients.website_hero, minHeight: 160 }}>
        {generated ? (
          <div>
            <p className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: SAGE }}>Barrier Skincare</p>
            <h2 className="text-[16px] font-bold leading-tight mb-2" style={{ color: CHALK }}>{h1}</h2>
            <p className="text-[10px] mb-4" style={{ color: CHALK + "88" }}>{h2.slice(0, 50)}</p>
            <button className="text-[10px] font-bold px-4 py-2 rounded-lg text-white" style={{ background: SAGE }}>
              {cta.replace("→", "").trim()} →
            </button>
            <div className="absolute top-2 right-2 text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full flex items-center gap-0.5" style={{ background: "rgba(255,255,255,0.6)", color: CHALK }}>
              <Sparkles className="w-2 h-2" /> AI
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-[9px] text-center" style={{ color: CHALK + "66" }}>{asset.visualConcept}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductImageMockup({ asset, generated }: { asset: CreativeAsset; generated: boolean }) {
  return (
    <div className="rounded-2xl overflow-hidden select-none" style={{ background: "#fff", width: 220, boxShadow: "0 8px 40px rgba(0,0,0,0.35)" }}>
      <div className="relative" style={{ aspectRatio: "1/1", background: platformGradients.product_image }}>
        {generated ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5">
            {["Cleanser", "Serum", "SPF Moisturizer"].map((p, i) => (
              <div key={p} className="w-full rounded-xl px-3 py-2 flex items-center gap-2" style={{ background: "rgba(255,255,255,0.6)" }}>
                <div className="w-6 h-8 rounded-md flex-shrink-0" style={{ background: [SAGE, BLUSH, "#E8C5B055"][i], border: "1px solid rgba(0,0,0,0.06)" }} />
                <p className="text-[9px] font-semibold" style={{ color: CHALK }}>{p}</p>
              </div>
            ))}
            <div className="absolute top-2 left-2 text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full flex items-center gap-0.5" style={{ background: "rgba(255,255,255,0.6)", color: CHALK }}>
              <Sparkles className="w-2 h-2" /> AI
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
            <p className="text-[9px]" style={{ color: CHALK + "66" }}>{asset.visualConcept}</p>
          </div>
        )}
      </div>
      <div className="p-3">
        <p className="text-[11px] font-bold text-gray-900 mb-0.5">Lumi Barrier Kit</p>
        <p className="text-[9px] text-gray-500 line-clamp-2">{headline(asset.copy)}</p>
      </div>
    </div>
  );
}

// ── Main export ──────────────────────────────────────────────────────────────

interface MediaPreviewProps {
  asset: CreativeAsset;
}

export function MediaPreview({ asset }: MediaPreviewProps) {
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 2200));
    setGenerated(true);
    setGenerating(false);
  };

  const mockup = (() => {
    switch (asset.type) {
      case "instagram":     return <InstagramMockup     asset={asset} generated={generated} />;
      case "tiktok":        return <TikTokMockup        asset={asset} generated={generated} />;
      case "meta_ad":       return <MetaAdMockup        asset={asset} generated={generated} />;
      case "email":         return <EmailMockup         asset={asset} generated={generated} />;
      case "website_hero":  return <WebsiteHeroMockup   asset={asset} generated={generated} />;
      case "product_image": return <ProductImageMockup  asset={asset} generated={generated} />;
      default:              return <InstagramMockup     asset={asset} generated={generated} />;
    }
  })();

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Mockup */}
      <motion.div
        key={generated ? "generated" : "concept"}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {mockup}
      </motion.div>

      {/* Generate button */}
      {!generated ? (
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-60"
          style={{ background: "rgba(200,217,106,0.12)", color: "#c8d96a", border: "1px solid rgba(200,217,106,0.2)" }}
        >
          <AnimatePresence mode="wait">
            {generating ? (
              <motion.div key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <RefreshCw className="w-4 h-4 animate-spin" />
              </motion.div>
            ) : (
              <motion.div key="spark" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Sparkles className="w-4 h-4" />
              </motion.div>
            )}
          </AnimatePresence>
          {generating ? "Generating visual…" : "Generate Visual"}
        </button>
      ) : (
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full flex items-center gap-1" style={{ background: "rgba(200,217,106,0.12)", color: "#c8d96a" }}>
            <Sparkles className="w-2.5 h-2.5" /> AI Generated
          </span>
          <button
            onClick={() => { setGenerated(false); setGenerating(false); }}
            className="text-[10px] flex items-center gap-1 px-2 py-1 rounded-lg transition-colors"
            style={{ color: "rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.04)" }}
          >
            <RefreshCw className="w-3 h-3" /> Regenerate
          </button>
        </div>
      )}

      {/* Visual concept note */}
      {!generated && !generating && (
        <p className="text-[10px] text-center max-w-[280px] leading-relaxed" style={{ color: "rgba(255,255,255,0.3)" }}>
          {asset.visualConcept}
        </p>
      )}
    </div>
  );
}
