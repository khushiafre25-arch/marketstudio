"use client";
import { motion } from "framer-motion";
import { TrendSignal, AudiencePersona } from "@/types";
import { TrendingUp, Radio, Search, ShoppingBag, MessageSquare, Globe, ExternalLink } from "lucide-react";

const sourceIcons: Record<string, React.ReactNode> = {
  social: <Radio className="w-3.5 h-3.5" />,
  news: <Globe className="w-3.5 h-3.5" />,
  competitor: <TrendingUp className="w-3.5 h-3.5" />,
  search: <Search className="w-3.5 h-3.5" />,
  retail: <ShoppingBag className="w-3.5 h-3.5" />,
  review: <MessageSquare className="w-3.5 h-3.5" />,
};

const impactStyle: Record<string, { color: string; bg: string }> = {
  high: { color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
  medium: { color: "#f0b429", bg: "rgba(240,180,41,0.1)" },
  low: { color: "rgba(255,255,255,0.4)", bg: "rgba(255,255,255,0.05)" },
};

interface TrendSignalCardProps {
  signal: TrendSignal;
  index?: number;
  personas?: AudiencePersona[];
}

export function TrendSignalCard({ signal, index = 0, personas = [] }: TrendSignalCardProps) {
  const impact = impactStyle[signal.impactLevel];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="rounded-xl p-4 transition-all"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ background: impact.bg, color: impact.color }}
        >
          {sourceIcons[signal.sourceType]}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span
              className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full"
              style={{ color: impact.color, background: impact.bg }}
            >
              {signal.impactLevel} impact
            </span>
            <span className="text-[9px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
              {signal.platform}
            </span>
            <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.2)" }}>·</span>
            <span className="text-[9px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
              {signal.category}
            </span>
          </div>

          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-medium leading-snug flex-1" style={{ color: "rgba(255,255,255,0.9)" }}>
              {signal.title}
            </p>
            {signal.url && (
              <a
                href={signal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 mt-0.5 p-1 rounded-md transition-colors hover:bg-white/10"
                title="View source"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <p className="text-xs mt-1 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
            {signal.description}
          </p>

          <div className="mt-3 rounded-lg p-2.5" style={{ background: "rgba(255,255,255,0.03)" }}>
            <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>
              Marketing Adjustment
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              {signal.marketingAdjustment}
            </p>
          </div>

          {signal.affectedPersonaIds.length > 0 && (
            <div className="mt-1.5 flex items-center gap-1.5">
              <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>Affects:</p>
              <div className="flex gap-1">
                {signal.affectedPersonaIds.map((id) => (
                  <span
                    key={id}
                    className="text-[10px] font-medium px-1.5 py-0.5 rounded-full capitalize"
                    style={{ background: "rgba(200,217,106,0.12)", color: "#c8d96a" }}
                  >
                    {personas.find((p) => p.id === id)?.name ?? id.replace("persona-", "")}
                  </span>
                ))}
              </div>
            </div>
          )}

          {signal.url && (
            <div className="mt-2">
              <a
                href={signal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] transition-colors hover:opacity-80"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                <ExternalLink className="w-2.5 h-2.5" />
                View source
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
