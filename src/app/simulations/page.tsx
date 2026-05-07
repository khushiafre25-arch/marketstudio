"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/AppShell";
import { SimulationMatrix } from "@/components/SimulationMatrix";
import { useAppStore } from "@/store/appStore";
import { mockBrandDNA } from "@/lib/mockData/mockBrandDNA";
import { mockCampaigns } from "@/lib/mockData/mockCampaigns";
import { mockPersonas } from "@/lib/mockData/mockPersonas";
import { mockTrendSignals } from "@/lib/mockData/mockTrendSignals";
import { mockAssets } from "@/lib/mockData/mockAssets";
import { simulateCampaign } from "@/lib/generators";
import { Activity, Play } from "lucide-react";
import { CampaignSimulation } from "@/types";
import { cn } from "@/lib/utils";

export default function SimulationsPage() {
  const { campaigns, assets, personas, simulations, addSimulation, setBrandDNA, setCampaigns, setPersonas, setTrendSignals, setAssets } = useAppStore();
  const [selectedCampaignId, setSelectedCampaignId] = useState("");
  const [selectedAssetId, setSelectedAssetId] = useState("");
  const [selectedPersonaIds, setSelectedPersonaIds] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [currentSim, setCurrentSim] = useState<CampaignSimulation | null>(null);

  const displayCampaigns = campaigns.length > 0 ? campaigns : mockCampaigns;
  const displayAssets = assets.length > 0 ? assets : mockAssets;
  const displayPersonas = personas.length > 0 ? personas : mockPersonas;

  useEffect(() => {
    if (campaigns.length === 0) {
      setBrandDNA(mockBrandDNA); setCampaigns(mockCampaigns); setPersonas(mockPersonas); setTrendSignals(mockTrendSignals); setAssets(mockAssets);
    }
  }, []);

  const filteredAssets = selectedCampaignId ? displayAssets.filter((a) => a.campaignId === selectedCampaignId) : displayAssets;
  const selectedAsset = displayAssets.find((a) => a.id === selectedAssetId);
  const selectedPersonas = displayPersonas.filter((p) => selectedPersonaIds.includes(p.id));

  const togglePersona = (id: string) =>
    setSelectedPersonaIds((prev) => prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]);

  const handleRun = async () => {
    if (!selectedAsset || selectedPersonas.length === 0) return;
    setRunning(true);
    await new Promise((r) => setTimeout(r, 2000));
    const sim = simulateCampaign(selectedAsset, selectedPersonas);
    addSimulation(sim);
    setCurrentSim(sim);
    setRunning(false);
  };

  const selectStyle = { background: "#2a2a2a", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" };

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <Activity className="w-10 h-10" style={{ color: "rgba(255,255,255,0.5)" }} />
          </div>
          <h1 className="text-4xl italic font-light mb-3" style={{ fontFamily: "var(--font-cormorant)", color: "white" }}>
            Simulate Campaign
          </h1>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            Test your assets against living personas
          </p>
        </div>

        <div className="flex gap-6">
          {/* Config */}
          <div className="w-72 flex-shrink-0 space-y-4">
            <div className="rounded-2xl p-5 space-y-4" style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>Campaign</label>
                <select
                  value={selectedCampaignId}
                  onChange={(e) => { setSelectedCampaignId(e.target.value); setSelectedAssetId(""); }}
                  className="w-full rounded-xl px-3 py-2 text-xs outline-none"
                  style={selectStyle}
                >
                  <option value="">All campaigns</option>
                  {displayCampaigns.map((c) => <option key={c.id} value={c.id}>{c.name.slice(0, 38)}...</option>)}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>Asset</label>
                <select
                  value={selectedAssetId}
                  onChange={(e) => setSelectedAssetId(e.target.value)}
                  className="w-full rounded-xl px-3 py-2 text-xs outline-none"
                  style={selectStyle}
                >
                  <option value="">Choose an asset...</option>
                  {filteredAssets.map((a) => <option key={a.id} value={a.id}>{a.title.split(" — ")[0]}</option>)}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                  Personas ({selectedPersonaIds.length} selected)
                </label>
                <div className="space-y-1.5">
                  {displayPersonas.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => togglePersona(p.id)}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all"
                      style={
                        selectedPersonaIds.includes(p.id)
                          ? { background: "rgba(200,217,106,0.1)", border: "1px solid rgba(200,217,106,0.25)" }
                          : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }
                      }
                    >
                      <span className="text-sm">{p.avatar}</span>
                      <span className="text-xs font-medium" style={{ color: selectedPersonaIds.includes(p.id) ? "#c8d96a" : "rgba(255,255,255,0.6)" }}>{p.name}</span>
                      <span className="text-[10px] ml-auto" style={{ color: "rgba(255,255,255,0.3)" }}>{p.age}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleRun}
                disabled={!selectedAssetId || selectedPersonaIds.length === 0 || running}
                className="w-full flex items-center justify-center gap-2 text-sm font-semibold py-2.5 rounded-xl transition-all disabled:opacity-40"
                style={{ background: "#c8d96a", color: "#111" }}
              >
                {running ? (
                  <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><Activity className="w-4 h-4" /></motion.div>Running...</>
                ) : (
                  <><Play className="w-4 h-4" /> Run Simulation</>
                )}
              </button>
            </div>

            {simulations.length > 0 && (
              <div className="rounded-2xl p-4" style={{ background: "#272727", border: "1px solid rgba(255,255,255,0.06)" }}>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>Past Simulations</p>
                {simulations.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentSim(s)}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors"
                    style={currentSim?.id === s.id ? { background: "rgba(200,217,106,0.1)", color: "#c8d96a" } : { color: "rgba(255,255,255,0.45)" }}
                  >
                    Resonance: {s.overallResonance} · {s.reactions.length} personas
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Results */}
          <div className="flex-1 min-w-0">
            {currentSim ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-white">Simulation Results</h2>
                  <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                    {new Date(currentSim.createdAt).toLocaleString()}
                  </span>
                </div>
                <SimulationMatrix simulation={currentSim} personas={displayPersonas} />
              </motion.div>
            ) : (
              <div
                className="flex flex-col items-center justify-center h-96 rounded-2xl border-dashed"
                style={{ border: "1px dashed rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.2)" }}
              >
                <Activity className="w-10 h-10 mb-3 opacity-30" />
                <p className="text-sm font-medium">Select a campaign, asset, and personas</p>
                <p className="text-xs mt-1 opacity-60">Then run a simulation to see reactions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
