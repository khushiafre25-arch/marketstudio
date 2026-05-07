"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { CampaignCard } from "@/components/CampaignCard";
import { useAppStore } from "@/store/appStore";
import { mockBrandDNA } from "@/lib/mockData/mockBrandDNA";
import { mockCampaigns } from "@/lib/mockData/mockCampaigns";
import { mockPersonas } from "@/lib/mockData/mockPersonas";
import { mockTrendSignals } from "@/lib/mockData/mockTrendSignals";
import { mockAssets } from "@/lib/mockData/mockAssets";
import { Lightbulb, RefreshCw } from "lucide-react";
import { CampaignIdea } from "@/types";

const goals = ["All", "Awareness", "Launch new product", "Increase conversions", "Re-engage customers"];

export default function CampaignsPage() {
  const { brandDNA, campaigns, setCampaigns, setBrandDNA, setPersonas, setTrendSignals, setAssets, setSelectedCampaign } = useAppStore();
  const router = useRouter();
  const [selectedGoal, setSelectedGoal] = useState("All");
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!brandDNA) { setBrandDNA(mockBrandDNA); setPersonas(mockPersonas); setTrendSignals(mockTrendSignals); setAssets(mockAssets); }
    if (campaigns.length === 0) setCampaigns(mockCampaigns);
  }, []);

  const filtered = selectedGoal === "All" ? campaigns : campaigns.filter((c) => c.goal === selectedGoal);

  const handleSelect = (campaign: CampaignIdea) => {
    setSelectedCampaign(campaign);
    router.push("/studio");
  };

  const handleRegenerate = async () => {
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 1800));
    setCampaigns(mockCampaigns);
    setGenerating(false);
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <Lightbulb className="w-10 h-10" style={{ color: "rgba(255,255,255,0.5)" }} />
          </div>
          <h1 className="text-4xl italic font-light mb-3" style={{ fontFamily: "var(--font-cormorant)", color: "white" }}>
            Campaign Ideas
          </h1>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            AI-generated campaigns tailored to {brandDNA?.brandName || "your brand"}'s DNA and audience
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2 flex-wrap">
            {goals.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGoal(g)}
                className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
                style={
                  selectedGoal === g
                    ? { background: "#c8d96a", color: "#111" }
                    : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }
                }
              >
                {g}
              </button>
            ))}
          </div>
          <button
            onClick={handleRegenerate}
            disabled={generating}
            className="flex items-center gap-1.5 text-xs font-medium rounded-lg px-3 py-2 transition-colors disabled:opacity-50"
            style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}
          >
            <RefreshCw className={`w-3 h-3 ${generating ? "animate-spin" : ""}`} />
            {generating ? "Generating..." : "Regenerate"}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {filtered.map((campaign, i) => (
            <CampaignCard key={campaign.id} campaign={campaign} onSelect={handleSelect} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16" style={{ color: "rgba(255,255,255,0.25)" }}>
            <Lightbulb className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-sm">No campaigns match this filter</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
