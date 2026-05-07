"use client";
import { motion } from "framer-motion";
import { PersonaEvolutionEvent } from "@/types";
import { Clock, Sparkles, TrendingUp } from "lucide-react";

interface PersonaTimelineProps {
  events: PersonaEvolutionEvent[];
  personaName: string;
}

const timeframeConfig = {
  last_week: { label: "Last Week", icon: Clock, color: "rgba(255,255,255,0.4)", border: "rgba(255,255,255,0.1)" },
  today: { label: "Today", icon: TrendingUp, color: "#c8d96a", border: "#c8d96a44" },
  emerging_next: { label: "Emerging Next", icon: Sparkles, color: "#f0b429", border: "#f0b42944" },
};

const order: PersonaEvolutionEvent["timeframe"][] = ["last_week", "today", "emerging_next"];

export function PersonaTimeline({ events, personaName }: PersonaTimelineProps) {
  const sorted = order.map((tf) => events.find((e) => e.timeframe === tf)).filter(Boolean) as PersonaEvolutionEvent[];

  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>
        {personaName}'s Evolution
      </p>
      <div className="relative">
        <div className="absolute left-[18px] top-6 bottom-6 w-px" style={{ background: "rgba(255,255,255,0.06)" }} />
        <div className="space-y-4">
          {sorted.map((event, i) => {
            const config = timeframeConfig[event.timeframe];
            const Icon = config.icon;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3"
              >
                <div
                  className="w-9 h-9 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10"
                  style={{ borderColor: config.border, background: "#1a1a1a", color: config.color }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <div className="text-[9px] font-bold uppercase tracking-widest mb-0.5" style={{ color: config.color }}>
                    {config.label}
                  </div>
                  <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.85)" }}>{event.obsession}</p>
                  <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>{event.context}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
