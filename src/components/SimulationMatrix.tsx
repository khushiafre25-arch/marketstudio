"use client";
import { CampaignSimulation, AudiencePersona } from "@/types";
import { ScoreBadge } from "./ScoreBadge";
import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp } from "lucide-react";

interface SimulationMatrixProps {
  simulation: CampaignSimulation;
  personas: AudiencePersona[];
}

export function SimulationMatrix({ simulation, personas }: SimulationMatrixProps) {
  const personaMap = Object.fromEntries(personas.map((p) => [p.id, p]));

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="rounded-2xl p-5" style={{ background: "rgba(200,217,106,0.06)", border: "1px solid rgba(200,217,106,0.15)" }}>
        <p className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: "#c8d96a88" }}>Simulation Summary</p>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <ScoreBadge score={simulation.overallResonance} variant="ring" size="lg" label="Overall" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5" style={{ color: "#c8d96a" }} />
              <div>
                <p className="text-[9px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>Best Fit</p>
                <p className="text-xs font-medium text-white capitalize">{personaMap[simulation.bestFitPersonaId]?.name || "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5" style={{ color: "#f0b429" }} />
              <div>
                <p className="text-[9px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>Weakest Fit</p>
                <p className="text-xs font-medium text-white capitalize">{personaMap[simulation.weakestFitPersonaId]?.name || "—"}</p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Risk Phrase</p>
            <p className="text-xs font-medium italic" style={{ color: "#ef4444" }}>{simulation.highestRiskPhrase}</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Recommended Revision</p>
          <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{simulation.recommendedRevisedCopy}</p>
        </div>
      </div>

      {/* Persona reaction grid */}
      <div className="space-y-4">
        {simulation.reactions.map((reaction, i) => {
          const persona = personaMap[reaction.personaId];
          return (
            <motion.div
              key={reaction.personaId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl p-5"
              style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{ background: (persona?.colorAccent || "#8B5CF6") + "22" }}
                >
                  {persona?.avatar || "👤"}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-white">{reaction.personaName}</h4>
                    <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>
                      {persona?.age} · {persona?.occupation}
                    </span>
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>{reaction.emotionalResponse}</p>
                </div>
              </div>

              <div className="rounded-xl p-3 mb-4" style={{ background: "rgba(255,255,255,0.03)" }}>
                <p className="text-xs italic leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>"{reaction.voiceQuote}"</p>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <ScoreBar label="Click" value={reaction.clickLikelihood} />
                <ScoreBar label="Share" value={reaction.shareLikelihood} />
                <ScoreBar label="Purchase" value={reaction.purchaseLikelihood} />
                <ScoreBar label="Trust" value={reaction.trustScore} positive />
                <ScoreBar label="Cringe Risk" value={reaction.cringeRisk} inverted />
                <ScoreBar label="Msg Fit" value={reaction.messageFitScore} positive />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>What to Change</p>
                <ul className="space-y-1">
                  {reaction.recommendations.map((rec, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                      <span style={{ color: "#c8d96a" }} className="mt-0.5">→</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ScoreBar({ label, value, inverted = false, positive = false }: { label: string; value: number; inverted?: boolean; positive?: boolean }) {
  const color = inverted
    ? value <= 20 ? "#c8d96a" : value <= 40 ? "#f0b429" : "#ef4444"
    : positive
    ? value >= 80 ? "#c8d96a" : value >= 60 ? "#f0b429" : "#ef4444"
    : value >= 70 ? "#818cf8" : value >= 50 ? "#60a5fa" : "rgba(255,255,255,0.2)";

  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.35)" }}>{label}</span>
        <span className="text-[9px] font-semibold" style={{ color: "rgba(255,255,255,0.6)" }}>{value}</span>
      </div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}
