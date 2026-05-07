"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

const steps = [
  { label: "Scanning website", duration: 1200 },
  { label: "Extracting visual identity", duration: 1400 },
  { label: "Reading tone of voice", duration: 1100 },
  { label: "Mapping products and audience", duration: 1600 },
  { label: "Building Business DNA", duration: 1300 },
];

export function LoadingAnalysisFlow({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    let idx = 0;
    const advance = () => {
      if (idx < steps.length) {
        const step = idx;
        setTimeout(() => {
          setCompletedSteps((prev) => [...prev, step]);
          setCurrentStep(step + 1);
          idx++;
          if (idx < steps.length) setTimeout(advance, 200);
          else setTimeout(onComplete, 600);
        }, steps[step].duration);
      }
    };
    setTimeout(advance, 400);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "#c8d96a" }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
            <Loader2 className="w-7 h-7" style={{ color: "#111" }} />
          </motion.div>
        </div>
        <h2
          className="text-2xl font-semibold italic"
          style={{ fontFamily: "var(--font-cormorant)", color: "white" }}
        >
          Analyzing your brand
        </h2>
        <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>Building your Business DNA profile</p>
      </motion.div>

      <div className="w-full max-w-sm space-y-3">
        {steps.map((step, i) => {
          const isDone = completedSteps.includes(i);
          const isActive = currentStep === i;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: i <= currentStep ? 1 : 0.25, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                {isDone ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <CheckCircle2 className="w-5 h-5" style={{ color: "#c8d96a" }} />
                  </motion.div>
                ) : isActive ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <Loader2 className="w-4 h-4" style={{ color: "#c8d96a" }} />
                  </motion.div>
                ) : (
                  <div className="w-4 h-4 rounded-full border-2" style={{ borderColor: "rgba(255,255,255,0.1)" }} />
                )}
              </div>
              <span className="text-sm" style={{ color: isDone ? "white" : isActive ? "#c8d96a" : "rgba(255,255,255,0.3)" }}>
                {step.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="w-full max-w-sm">
        <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: "#c8d96a" }}
            initial={{ width: "0%" }}
            animate={{ width: `${(completedSteps.length / steps.length) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
        <p className="text-xs mt-2 text-right" style={{ color: "rgba(255,255,255,0.3)" }}>
          {completedSteps.length} / {steps.length}
        </p>
      </div>
    </div>
  );
}
