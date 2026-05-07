"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Zap, ArrowRight, Globe } from "lucide-react";
import { LoadingAnalysisFlow } from "@/components/LoadingAnalysisFlow";
import { useAppStore } from "@/store/appStore";
import { generateBrandDNA, generateCampaignIdeas, generatePersonas, fetchTrendSignals, getAssets } from "@/lib/generators";

const categories = ["Beauty & Skincare", "Fashion & Apparel", "Food & Beverage", "Health & Wellness", "Technology", "Home & Living", "Fitness", "Education", "Finance", "Other"];
const regions = ["United States", "United Kingdom", "Canada", "Australia", "Europe", "Global"];
const customerTypes = ["Gen Z Women", "Millennial Women", "Gen Z Men", "Millennial Men", "Parents", "Professionals", "Students", "Seniors", "Mixed audience"];

const selectStyle = {
  background: "#2a2a2a",
  borderColor: "rgba(255,255,255,0.1)",
  color: "rgba(255,255,255,0.75)",
};

export default function OnboardingPage() {
  const router = useRouter();
  const { setBrandDNA, setCampaigns, setPersonas, setTrendSignals, setAssets, setOnboardingComplete } = useAppStore();
  const [analyzing, setAnalyzing] = useState(false);
  const [form, setForm] = useState({ website: "", description: "", category: "Beauty & Skincare", region: "United States", customerType: "Gen Z & Millennial Women" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.website) return;
    setAnalyzing(true);
  };

  const handleAnalysisComplete = () => {
    const dna = generateBrandDNA(form);
    setBrandDNA(dna);
    setCampaigns(generateCampaignIdeas(dna));
    setPersonas(generatePersonas(dna));
    setTrendSignals(fetchTrendSignals());
    setAssets(getAssets());
    setOnboardingComplete(true);
    router.push("/brand");
  };

  if (analyzing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: "#1a1a1a" }}>
        <LoadingAnalysisFlow onComplete={handleAnalysisComplete} />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#1a1a1a" }}>
      {/* Nav */}
      <nav className="border-b px-6 h-14 flex items-center" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#c8d96a" }}>
            <Zap className="w-3.5 h-3.5" style={{ color: "#111" }} />
          </div>
          <span className="text-sm font-semibold" style={{ color: "#c8d96a" }}>MarketStudio</span>
          <span className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded" style={{ background: "#2a2a2a", color: "#888" }}>Beta</span>
        </div>
      </nav>

      <div className="max-w-lg mx-auto px-6 pt-16 pb-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1
            className="text-4xl italic font-light mb-2"
            style={{ fontFamily: "var(--font-cormorant)", color: "white" }}
          >
            Analyze your brand
          </h1>
          <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
            Enter your website and we'll build your Business DNA — tone, colors, audience, and more.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: "rgba(255,255,255,0.35)" }}>
                Website URL *
              </label>
              <div
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 transition-all"
                style={{ background: "#2a2a2a", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <Globe className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(255,255,255,0.3)" }} />
                <input
                  type="text"
                  placeholder="yourbrand.com"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="flex-1 text-sm bg-transparent outline-none placeholder:opacity-30"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: "rgba(255,255,255,0.35)" }}>
                Brand Description <span className="normal-case font-normal opacity-60">(optional)</span>
              </label>
              <textarea
                placeholder="Tell us what makes your brand unique..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none resize-none placeholder:opacity-30"
                style={{ background: "#2a2a2a", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.75)" }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Business Category", key: "category", options: categories },
                { label: "Target Region", key: "region", options: regions },
              ].map(({ label, key, options }) => (
                <div key={key}>
                  <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: "rgba(255,255,255,0.35)" }}>{label}</label>
                  <select
                    value={(form as any)[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full rounded-xl px-3 py-2.5 text-sm outline-none"
                    style={selectStyle}
                  >
                    {options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5" style={{ color: "rgba(255,255,255,0.35)" }}>Primary Customer Type</label>
              <select
                value={form.customerType}
                onChange={(e) => setForm({ ...form, customerType: e.target.value })}
                className="w-full rounded-xl px-3 py-2.5 text-sm outline-none"
                style={selectStyle}
              >
                {customerTypes.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 text-sm font-semibold py-3 rounded-xl transition-all"
              style={{ background: "#c8d96a", color: "#111" }}
            >
              Analyze my brand <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.25)" }}>
              No account needed · Demo uses Lumi Skincare mock data
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
