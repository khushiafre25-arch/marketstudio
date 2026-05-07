import { create } from "zustand";
import { AppState, BrandDNA, CampaignIdea, AudiencePersona, TrendSignal, CampaignSimulation, CreativeAsset } from "@/types";
import { mockEvolutionEvents } from "@/lib/mockData/mockPersonas";
import { PersonaEvolutionEvent } from "@/types";

interface AppStore extends AppState {
  evolutionEvents: PersonaEvolutionEvent[];
  setBrandDNA: (dna: BrandDNA) => void;
  setCampaigns: (campaigns: CampaignIdea[]) => void;
  setSelectedCampaign: (campaign: CampaignIdea | null) => void;
  setAssets: (assets: CreativeAsset[]) => void;
  updateAsset: (assetId: string, updates: Partial<CreativeAsset>) => void;
  setPersonas: (personas: AudiencePersona[]) => void;
  setTrendSignals: (signals: TrendSignal[]) => void;
  setTrendsApplied: (applied: boolean) => void;
  setOnboardingComplete: (complete: boolean) => void;
  setCurrentStep: (step: AppState["currentStep"]) => void;
  addSimulation: (sim: CampaignSimulation) => void;
  updateBrandRule: (ruleId: string, updates: Partial<{ rule: string; locked: boolean }>) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  brandDNA: null,
  campaigns: [],
  selectedCampaign: null,
  assets: [],
  personas: [],
  trendSignals: [],
  evolutionEvents: mockEvolutionEvents,
  simulations: [],
  trendsApplied: false,
  onboardingComplete: false,
  currentStep: "landing",

  setBrandDNA: (dna) => set({ brandDNA: dna }),
  setCampaigns: (campaigns) => set({ campaigns }),
  setSelectedCampaign: (campaign) => set({ selectedCampaign: campaign }),
  setAssets: (assets) => set({ assets }),
  updateAsset: (assetId, updates) =>
    set((state) => ({ assets: state.assets.map((a) => a.id === assetId ? { ...a, ...updates } : a) })),
  setPersonas: (personas) => set({ personas }),
  setTrendSignals: (signals) => set({ trendSignals: signals }),
  setTrendsApplied: (applied) => set({ trendsApplied: applied }),
  setOnboardingComplete: (complete) => set({ onboardingComplete: complete }),
  setCurrentStep: (step) => set({ currentStep: step }),
  addSimulation: (sim) => set((state) => ({ simulations: [...state.simulations, sim] })),
  updateBrandRule: (ruleId, updates) =>
    set((state) => ({
      brandDNA: state.brandDNA
        ? {
            ...state.brandDNA,
            brandRules: state.brandDNA.brandRules.map((r) =>
              r.id === ruleId ? { ...r, ...updates } : r
            ),
          }
        : null,
    })),
}));
