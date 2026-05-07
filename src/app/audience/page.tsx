"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { AudiencePersonaCard } from "@/components/AudiencePersonaCard";
import { TrendSignalCard } from "@/components/TrendSignalCard";
import { PersonaTimeline } from "@/components/PersonaTimeline";
import { useAppStore } from "@/store/appStore";
import { mockBrandDNA } from "@/lib/mockData/mockBrandDNA";
import { mockPersonas, mockEvolutionEvents } from "@/lib/mockData/mockPersonas";
import { mockTrendSignals } from "@/lib/mockData/mockTrendSignals";
import { mockCampaigns } from "@/lib/mockData/mockCampaigns";
import { mockAssets } from "@/lib/mockData/mockAssets";
import { applyTrendSignals } from "@/lib/generators";
import { Users, Zap, Radio, ChevronsUpDown, RefreshCw, CheckCircle2 } from "lucide-react";

interface FeedMeta {
  total: number;
  fetchedAt: string;
  sources: {
    reddit: boolean; googleNews: boolean; beautyPress: boolean; amazon: boolean;
    googleTrends: boolean; newsAPI: boolean; guardian: boolean; gnews: boolean;
    youtube: boolean; currents: boolean;
  };
}

export default function AudiencePage() {
  const {
    personas, trendSignals, trendsApplied, evolutionEvents,
    setBrandDNA, setPersonas, setTrendSignals, setCampaigns, setAssets, setTrendsApplied,
  } = useAppStore();

  const displayPersonas    = personas.length > 0 ? personas : mockPersonas;
  const displaySignals     = trendSignals.length > 0 ? trendSignals : mockTrendSignals;
  const targetPersonas     = displayPersonas.filter((p) => p.personaType === "target");
  const peripheralPersonas = displayPersonas.filter((p) => p.personaType === "peripheral");

  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [applying, setApplying] = useState(false);
  const [feedLoading, setFeedLoading] = useState(false);
  const [feedMeta, setFeedMeta] = useState<FeedMeta | null>(null);
  const [usingLive, setUsingLive] = useState(false);

  const fetchLiveFeed = async () => {
    setFeedLoading(true);
    try {
      const res = await fetch("/api/trends");
      if (res.ok) {
        const data = await res.json();
        if (data.signals?.length > 0) {
          setTrendSignals(data.signals);
          setFeedMeta(data.meta);
          setUsingLive(true);
        }
      }
    } catch { /* fall back to mock */ }
    finally { setFeedLoading(false); }
  };

  const allTargetsExpanded = targetPersonas.length > 0 &&
    targetPersonas.every((p) => expandedIds.has(p.id));

  const togglePersona = (id: string) =>
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleAll = () =>
    setExpandedIds(
      allTargetsExpanded ? new Set() : new Set(targetPersonas.map((p) => p.id))
    );

  useEffect(() => {
    if (personas.length === 0) {
      setBrandDNA(mockBrandDNA);
      setPersonas(mockPersonas);
      setTrendSignals(mockTrendSignals);
      setCampaigns(mockCampaigns);
      setAssets(mockAssets);
    }
    // Attempt to hydrate feed with live data on mount
    fetchLiveFeed();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleApplyTrends = async () => {
    if (trendsApplied) { setTrendsApplied(false); setPersonas(mockPersonas); return; }
    setApplying(true);
    await new Promise((r) => setTimeout(r, 1600));
    setPersonas(applyTrendSignals(displayPersonas, displaySignals));
    setTrendsApplied(true);
    setApplying(false);
  };

  // persona selected for timeline panel = the one persona that's expanded alone
  const singleExpanded = expandedIds.size === 1 ? [...expandedIds][0] : null;
  const selectedPersona = singleExpanded ? displayPersonas.find((p) => p.id === singleExpanded) : null;
  const personaEvolutions = singleExpanded
    ? evolutionEvents.filter((e) => e.personaId === singleExpanded)
    : [];

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Users className="w-10 h-10" style={{ color: "rgba(255,255,255,0.5)" }} />
          </div>
          <div className="flex items-center justify-center gap-2 mb-3">
            <h1
              className="text-4xl italic font-light"
              style={{ fontFamily: "var(--font-cormorant)", color: "white" }}
            >
              Audience Lab
            </h1>
            <span
              className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full"
              style={{ background: "rgba(200,217,106,0.12)", color: "#c8d96a" }}
            >
              New
            </span>
          </div>
          <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.4)" }}>
            Living personas, powered by real-time cultural intelligence
          </p>

          {/* Controls row */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleApplyTrends}
              disabled={applying}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
              style={
                trendsApplied
                  ? { background: "#c8d96a", color: "#111" }
                  : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.1)" }
              }
            >
              <motion.div
                animate={applying ? { rotate: 360 } : {}}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Zap className="w-4 h-4" />
              </motion.div>
              {applying ? "Applying signals..." : trendsApplied ? "Signals Applied ✓" : "Apply today's cultural signals"}
            </button>

            <button
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all"
              style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <ChevronsUpDown className="w-3.5 h-3.5" />
              {allTargetsExpanded ? "Collapse All" : "Expand All"}
            </button>
          </div>
        </div>

        {trendsApplied && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl px-4 py-3 text-sm flex items-center gap-2 mb-6"
            style={{ background: "rgba(200,217,106,0.06)", border: "1px solid rgba(200,217,106,0.15)", color: "rgba(200,217,106,0.8)" }}
          >
            <Zap className="w-4 h-4 flex-shrink-0" style={{ color: "#c8d96a" }} />
            Cultural signals applied — persona obsessions, trust triggers, and messaging recommendations updated.
          </motion.div>
        )}

        <div className="flex gap-6">
          {/* Persona list */}
          <div className="flex-1 min-w-0">
            {/* Target personas */}
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
                {targetPersonas.length} Target Personas
              </p>
              <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>
                {expandedIds.size} expanded
              </p>
            </div>
            <div className="space-y-2">
              {targetPersonas.map((persona) => {
                const relevantSignals = displaySignals.filter((s) =>
                  s.affectedPersonaIds.includes(persona.id)
                );
                return (
                  <AudiencePersonaCard
                    key={persona.id}
                    persona={persona}
                    relevantSignals={relevantSignals}
                    trendsApplied={trendsApplied}
                    expanded={expandedIds.has(persona.id)}
                    onToggle={() => togglePersona(persona.id)}
                  />
                );
              })}
            </div>

            {/* Divider + peripheral section */}
            <div className="my-6">
              <div className="flex items-center gap-3">
                <div className="flex-1 border-t border-dashed" style={{ borderColor: "rgba(255,255,255,0.08)" }} />
                <div className="flex flex-col items-center gap-1 px-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest whitespace-nowrap" style={{ color: "rgba(255,255,255,0.2)" }}>
                    Broader Population
                  </p>
                  <p className="text-[9px] text-center whitespace-nowrap" style={{ color: "rgba(255,255,255,0.15)" }}>
                    not your target — but they exist
                  </p>
                </div>
                <div className="flex-1 border-t border-dashed" style={{ borderColor: "rgba(255,255,255,0.08)" }} />
              </div>
            </div>

            <div className="space-y-2">
              {peripheralPersonas.map((persona) => (
                <AudiencePersonaCard
                  key={persona.id}
                  persona={persona}
                  relevantSignals={[]}
                  trendsApplied={false}
                  expanded={expandedIds.has(persona.id)}
                  onToggle={() => togglePersona(persona.id)}
                />
              ))}
            </div>
          </div>

          {/* Right panel */}
          <div className="w-76 flex-shrink-0 space-y-4" style={{ width: 288 }}>
            {/* Timeline — shows when exactly one persona is expanded */}
            <AnimatePresence mode="wait">
              {selectedPersona && (
                <motion.div
                  key={selectedPersona.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="rounded-2xl p-5"
                  style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <PersonaTimeline
                    events={personaEvolutions}
                    personaName={selectedPersona.name}
                  />
                </motion.div>
              )}

              {!selectedPersona && (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl p-5 text-center"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.07)" }}
                >
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
                    Expand a single persona<br />to see their evolution timeline
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Live Culture Feed */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div
                className="px-4 py-3 space-y-2"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
              >
                <div className="flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5" style={{ color: "#f0b429" }} />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white">Live Culture Feed</h3>
                  <span className="ml-auto flex items-center gap-1.5">
                    {usingLive ? (
                      <CheckCircle2 className="w-3 h-3" style={{ color: "#c8d96a" }} />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#f0b429" }} />
                    )}
                    <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.3)" }}>
                      {usingLive ? "Live" : "Mock"}
                    </span>
                    <button
                      onClick={fetchLiveFeed}
                      disabled={feedLoading}
                      className="ml-1 p-1 rounded-lg transition-colors disabled:opacity-40"
                      style={{ background: "rgba(255,255,255,0.05)" }}
                      title="Refresh feed"
                    >
                      <RefreshCw className={`w-3 h-3 ${feedLoading ? "animate-spin" : ""}`} style={{ color: "rgba(255,255,255,0.4)" }} />
                    </button>
                  </span>
                </div>

                {/* Source status pills */}
                {feedMeta && (
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(feedMeta.sources).map(([src, active]) => (
                      active ? (
                        <span key={src} className="text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full"
                          style={{ background: "rgba(200,217,106,0.1)", color: "#c8d96a" }}>
                          {src === "googleNews" ? "Google News" : src === "newsAPI" ? "NewsAPI" : src.charAt(0).toUpperCase() + src.slice(1)}
                        </span>
                      ) : null
                    ))}
                    <span className="text-[8px]" style={{ color: "rgba(255,255,255,0.2)" }}>
                      {feedMeta.total} signals · {new Date(feedMeta.fetchedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-3 space-y-3 max-h-[480px] overflow-y-auto">
                {feedLoading ? (
                  <div className="py-8 text-center">
                    <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2" style={{ color: "rgba(255,255,255,0.2)" }} />
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>Fetching live signals…</p>
                  </div>
                ) : (
                  displaySignals.map((signal, i) => (
                    <TrendSignalCard key={signal.id} signal={signal} index={i} personas={displayPersonas} />
                  ))
                )}
              </div>
            </div>

            {/* Trend sources */}
            <div
              className="rounded-2xl p-4"
              style={{ background: "#111", border: "1px solid rgba(255,255,255,0.04)" }}
            >
              <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.25)" }}>
                Connected Sources
              </p>
              <p className="text-[9px] mb-3" style={{ color: "rgba(255,255,255,0.15)" }}>
                {feedMeta ? `${feedMeta.total} signals · ${Object.values(feedMeta.sources).filter(Boolean).length} active sources` : "loading…"}
              </p>

              {/* No-key sources */}
              <p className="text-[8px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "rgba(255,255,255,0.15)" }}>Always-on (no key needed)</p>
              <div className="space-y-1 mb-3">
                {[
                  { label: "Reddit · 9 subs (SkincareAddiction, AsianBeauty, beauty, MakeupAddiction, 30PlusSkinCare, tretinoin, malegrooming, NaturalBeauty, Makeup)", active: feedMeta?.sources.reddit ?? true, key: null },
                  { label: "Google News RSS", active: feedMeta?.sources.googleNews ?? true, key: null },
                  { label: "Beauty Press RSS (Allure, Byrdie, WWD, Glossy, Beauty Independent, Cosmo, Refinery29, Into The Gloss)", active: feedMeta?.sources.beautyPress ?? false, key: null },
                  { label: "Amazon Best Sellers Beauty", active: feedMeta?.sources.amazon ?? false, key: null },
                  { label: "Google Daily Trends (beauty-filtered)", active: feedMeta?.sources.googleTrends ?? false, key: null },
                ].map((src) => (
                  <div key={src.label} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-0.5"
                      style={{ background: src.active ? "#c8d96a" : "rgba(255,255,255,0.12)" }} />
                    <span className="text-[9px] flex-1 leading-tight" style={{ color: src.active ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.18)" }}>
                      {src.label}
                    </span>
                    <span className="text-[8px] flex-shrink-0" style={{ color: src.active ? "#c8d96a66" : "rgba(255,255,255,0.12)" }}>
                      {src.active ? "live" : "—"}
                    </span>
                  </div>
                ))}
              </div>

              {/* Keyed sources */}
              <p className="text-[8px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "rgba(255,255,255,0.15)" }}>Free tier (add key to .env.local)</p>
              <div className="space-y-1">
                {[
                  { label: "YouTube Data API v3", active: feedMeta?.sources.youtube ?? false, envKey: "YOUTUBE_API_KEY", note: "10k units/day free" },
                  { label: "Currents API", active: feedMeta?.sources.currents ?? false, envKey: "CURRENTS_API_KEY", note: "200 req/day free" },
                  { label: "NewsAPI.org", active: feedMeta?.sources.newsAPI ?? false, envKey: "NEWSAPI_KEY", note: "100 req/day free" },
                  { label: "The Guardian", active: feedMeta?.sources.guardian ?? false, envKey: "GUARDIAN_KEY", note: "free" },
                  { label: "GNews", active: feedMeta?.sources.gnews ?? false, envKey: "GNEWS_KEY", note: "100 req/day free" },
                ].map((src) => (
                  <div key={src.label} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: src.active ? "#c8d96a" : "rgba(255,255,255,0.12)" }} />
                    <span className="text-[9px] flex-1" style={{ color: src.active ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.18)" }}>
                      {src.label}
                    </span>
                    <span className="text-[8px]" style={{ color: src.active ? "#c8d96a66" : "rgba(255,255,255,0.12)" }}>
                      {src.active ? "live" : src.envKey}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
