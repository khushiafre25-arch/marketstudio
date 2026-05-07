"use client";
import { useState } from "react";
import { Lock, Unlock, CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/appStore";

interface BrandRuleCardProps {
  rule: { id: string; rule: string; type: "do" | "dont"; locked: boolean };
}

export function BrandRuleCard({ rule }: BrandRuleCardProps) {
  const updateBrandRule = useAppStore((s) => s.updateBrandRule);
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(rule.rule);

  return (
    <motion.div
      layout
      className="flex items-start gap-3 p-3 rounded-xl border transition-all"
      style={{
        background: rule.locked ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.02)",
        borderColor: rule.locked ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.05)",
      }}
    >
      <div className="mt-0.5">
        {rule.type === "do" ? (
          <CheckCircle2 className="w-4 h-4" style={{ color: "#c8d96a" }} />
        ) : (
          <XCircle className="w-4 h-4" style={{ color: "#ef4444" }} />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div
          className="text-[10px] font-bold uppercase tracking-widest mb-0.5"
          style={{ color: rule.type === "do" ? "#c8d96a" : "#ef4444" }}
        >
          {rule.type === "do" ? "Do" : "Don't"}
        </div>
        {editing && !rule.locked ? (
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => { updateBrandRule(rule.id, { rule: value }); setEditing(false); }}
            onKeyDown={(e) => { if (e.key === "Enter") { updateBrandRule(rule.id, { rule: value }); setEditing(false); } }}
            className="w-full text-sm bg-transparent outline-none pb-0.5 border-b"
            style={{ color: "rgba(255,255,255,0.8)", borderColor: "#c8d96a" }}
          />
        ) : (
          <p
            className="text-sm cursor-pointer"
            style={{ color: "rgba(255,255,255,0.7)" }}
            onClick={() => !rule.locked && setEditing(true)}
          >
            {value}
          </p>
        )}
      </div>

      <button
        onClick={() => updateBrandRule(rule.id, { locked: !rule.locked })}
        className="p-1 rounded-lg transition-colors mt-0.5"
        style={{
          color: rule.locked ? "#c8d96a" : "rgba(255,255,255,0.2)",
          background: rule.locked ? "rgba(200,217,106,0.12)" : "transparent",
        }}
        title={rule.locked ? "Locked" : "Unlocked"}
      >
        {rule.locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
      </button>
    </motion.div>
  );
}
