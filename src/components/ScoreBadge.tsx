"use client";
import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "ring" | "pill" | "bar";
}

function getScoreColor(score: number) {
  if (score >= 85) return { text: "#c8d96a", ring: "#c8d96a", bar: "#c8d96a", bg: "rgba(200,217,106,0.12)" };
  if (score >= 70) return { text: "#f0b429", ring: "#f0b429", bar: "#f0b429", bg: "rgba(240,180,41,0.12)" };
  return { text: "#ef4444", ring: "#ef4444", bar: "#ef4444", bg: "rgba(239,68,68,0.12)" };
}

export function ScoreBadge({ score, label, size = "md", variant = "pill" }: ScoreBadgeProps) {
  const colors = getScoreColor(score);

  if (variant === "ring") {
    const r = size === "lg" ? 28 : 20;
    const circ = 2 * Math.PI * r;
    const dash = (score / 100) * circ;
    const svgSize = size === "lg" ? 80 : 56;

    return (
      <div className="flex flex-col items-center gap-1">
        <div className="relative" style={{ width: svgSize, height: svgSize }}>
          <svg width={svgSize} height={svgSize} className="-rotate-90">
            <circle cx={svgSize/2} cy={svgSize/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={size === "lg" ? 6 : 4} />
            <circle
              cx={svgSize/2} cy={svgSize/2} r={r}
              fill="none"
              stroke={colors.ring}
              strokeWidth={size === "lg" ? 6 : 4}
              strokeDasharray={`${dash} ${circ}`}
              strokeLinecap="round"
              style={{ transition: "stroke-dasharray 0.8s ease" }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-bold text-xs" style={{ color: colors.text }}>
            {score}
          </span>
        </div>
        {label && <span className="text-[10px] text-center leading-tight" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</span>}
      </div>
    );
  }

  if (variant === "bar") {
    return (
      <div className="w-full">
        {label && (
          <div className="flex justify-between mb-1">
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</span>
            <span className="text-xs font-semibold" style={{ color: colors.text }}>{score}</span>
          </div>
        )}
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${score}%`, background: colors.bar }} />
        </div>
      </div>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
      style={{ color: colors.text, background: colors.bg }}
    >
      {score}
      {label && <span className="font-normal opacity-70">{label}</span>}
    </span>
  );
}
