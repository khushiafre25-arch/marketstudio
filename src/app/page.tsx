"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, ArrowRight, Dna, Lightbulb, Palette, Users, Activity, Sparkles, TrendingUp, Globe } from "lucide-react";

// Landing page uses its own dark design matching the app shell

const features = [
  { icon: Dna, title: "Brand DNA", description: "Analyze your website to extract tone, color palette, typography, and brand identity in seconds.", color: "from-violet-500 to-indigo-500" },
  { icon: Lightbulb, title: "Campaign Ideas", description: "Generate tailored, strategy-backed campaign concepts matched to your brand voice and goals.", color: "from-amber-400 to-orange-500" },
  { icon: Palette, title: "Creative Studio", description: "Create and edit social posts, ads, email copy, and website hero content — all on-brand.", color: "from-pink-500 to-rose-500" },
  { icon: Users, title: "Living Audience Personas", description: "Real-time customer personas that evolve with cultural signals, trends, and market shifts.", color: "from-emerald-400 to-teal-500", isNew: true },
  { icon: Activity, title: "Performance Simulation", description: "Test campaigns against detailed personas and see how each audience segment will actually respond.", color: "from-blue-500 to-cyan-500" },
];

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#1a1a1a" }}>
      <nav className="fixed top-0 inset-x-0 z-50 border-b" style={{ background: "rgba(26,26,26,0.9)", backdropFilter: "blur(12px)", borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#c8d96a" }}>
              <Zap className="w-3.5 h-3.5" style={{ color: "#111" }} />
            </div>
            <span className="text-sm font-semibold" style={{ color: "#c8d96a" }}>MarketStudio</span>
            <span className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded" style={{ background: "#2a2a2a", color: "#666" }}>Beta</span>
          </div>
          <Link href="/onboarding" className="text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors flex items-center gap-1.5" style={{ background: "#c8d96a", color: "#111" }}>
            Get started <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>

      <section className="pt-36 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full mb-8" style={{ background: "rgba(200,217,106,0.1)", color: "#c8d96a", border: "1px solid rgba(200,217,106,0.2)" }}>
              <Sparkles className="w-3 h-3" />
              New: Living Audience Personas — personas that evolve with culture
            </div>
            <h1 className="text-6xl font-light italic leading-tight mb-6" style={{ fontFamily: "var(--font-cormorant)", color: "white" }}>
              Your AI marketing studio,<br />
              powered by living audience intelligence
            </h1>
            <p className="text-lg leading-relaxed mb-10 max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.45)" }}>
              Analyze your brand, generate campaigns, and test them against real-time evolving customer personas before you publish.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/onboarding" className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl transition-all" style={{ background: "#c8d96a", color: "#111" }}>
                Start with your website <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/brand" className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-xl transition-colors" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.6)" }}>
                View demo brand →
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }} className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[{ value: "5–7", label: "AI-generated personas per brand" }, { value: "8+", label: "Real-time trend sources" }, { value: "∞", label: "Cultural signals tracked" }].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-light" style={{ color: "#c8d96a", fontFamily: "var(--font-cormorant)" }}>{s.value}</div>
                <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-6" style={{ background: "#111" }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-light italic text-center mb-2" style={{ fontFamily: "var(--font-cormorant)", color: "white" }}>Everything you need to market smarter</h2>
          <p className="text-sm text-center mb-10" style={{ color: "rgba(255,255,255,0.35)" }}>From brand analysis to persona-tested creative — in one studio.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="rounded-2xl p-5 hover:-translate-y-0.5 transition-all"
                  style={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: "rgba(200,217,106,0.1)" }}>
                    <Icon className="w-4.5 h-4.5" style={{ color: "#c8d96a" }} />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white">{f.title}</h3>
                    {(f as any).isNew && <span className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full" style={{ background: "rgba(200,217,106,0.12)", color: "#c8d96a" }}>New</span>}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>{f.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(200,217,106,0.1)" }}>
            <TrendingUp className="w-6 h-6" style={{ color: "#c8d96a" }} />
          </div>
          <h2 className="text-4xl font-light italic mb-5" style={{ fontFamily: "var(--font-cormorant)", color: "white" }}>
            Don't just generate content.<br />
            Test how culture will receive it.
          </h2>
          <p className="text-base leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.4)" }}>
            Living Audience Personas are updated by real-time signals from TikTok, Reddit, Google Trends, and more — so your campaigns stay relevant as culture moves.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left mb-10">
            {["Google Trends", "TikTok", "Reddit", "Instagram", "Pinterest", "YouTube", "News APIs", "Retail Data"].map((src) => (
              <div key={src} className="flex items-center gap-2 rounded-xl px-3 py-2.5" style={{ background: "rgba(255,255,255,0.04)" }}>
                <Globe className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "rgba(255,255,255,0.25)" }} />
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{src}</span>
              </div>
            ))}
          </div>
          <Link href="/audience" className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl transition-all" style={{ background: "#c8d96a", color: "#111" }}>
            Explore Audience Lab <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <footer className="py-8 px-6 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>MarketStudio prototype · Mock data only · Built for PM demo purposes</p>
      </footer>
    </div>
  );
}
