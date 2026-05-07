"use client";
import { motion } from "framer-motion";
import { CampaignIdea } from "@/types";
import { ScoreBadge } from "./ScoreBadge";
import { ArrowRight, Users, Megaphone } from "lucide-react";
import Link from "next/link";

interface CampaignCardProps {
  campaign: CampaignIdea;
  onSelect?: (c: CampaignIdea) => void;
  selected?: boolean;
  index?: number;
}

export function CampaignCard({ campaign, onSelect, selected, index = 0 }: CampaignCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="rounded-2xl p-5 cursor-pointer transition-all hover:-translate-y-0.5"
      style={{
        background: "#272727",
        border: selected ? "1px solid rgba(200,217,106,0.4)" : "1px solid rgba(255,255,255,0.06)",
        boxShadow: selected ? "0 0 0 1px rgba(200,217,106,0.1)" : "none",
      }}
      onClick={() => onSelect?.(campaign)}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full"
              style={{ background: "rgba(200,217,106,0.12)", color: "#c8d96a" }}
            >
              {campaign.goal}
            </span>
          </div>
          <h3 className="font-semibold text-white text-sm leading-snug">{campaign.name}</h3>
        </div>
        <ScoreBadge score={campaign.audienceFitScore} label="fit" variant="ring" />
      </div>

      <p className="text-xs leading-relaxed mb-3" style={{ color: "rgba(255,255,255,0.5)" }}>
        {campaign.strategicInsight}
      </p>

      <div className="space-y-2 mb-4">
        <div className="flex items-start gap-2">
          <Users className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} />
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>{campaign.targetAudience}</p>
        </div>
        <div className="flex items-start gap-2">
          <Megaphone className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} />
          <p className="text-xs italic" style={{ color: "rgba(255,255,255,0.55)" }}>"{campaign.coreMessage}"</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {campaign.suggestedChannels.map((ch) => (
          <span key={ch} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}>
            {ch}
          </span>
        ))}
      </div>

      {/* Persona resonance bars */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Persona Resonance</p>
        <div className="space-y-1.5">
          {campaign.personaResonance.map((pr) => (
            <div key={pr.personaId} className="flex items-center gap-2">
              <span className="text-[10px] w-10" style={{ color: "rgba(255,255,255,0.4)" }}>{pr.personaName}</span>
              <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${pr.score}%`,
                    background: pr.score >= 85 ? "#c8d96a" : pr.score >= 70 ? "#f0b429" : "#ef4444",
                  }}
                />
              </div>
              <span className="text-[10px] font-medium w-6 text-right" style={{ color: pr.score >= 85 ? "#c8d96a" : pr.score >= 70 ? "#f0b429" : "#ef4444" }}>
                {pr.score}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          className="flex-1 text-xs font-semibold rounded-lg px-3 py-2 transition-colors flex items-center justify-center gap-1.5"
          style={{ background: "#c8d96a", color: "#111" }}
          onClick={(e) => { e.stopPropagation(); onSelect?.(campaign); }}
        >
          Open in Studio <ArrowRight className="w-3 h-3" />
        </button>
        <Link
          href="/simulations"
          className="text-xs font-medium rounded-lg px-3 py-2 transition-colors"
          style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.6)" }}
          onClick={(e) => e.stopPropagation()}
        >
          Simulate
        </Link>
      </div>
    </motion.div>
  );
}
