export interface BrandDNA {
  id: string;
  brandName: string;
  website: string;
  industry: string;
  description: string;
  targetRegion: string;
  primaryCustomerType: string;
  toneOfVoice: string[];
  colorPalette: { name: string; hex: string }[];
  typographyStyle: string;
  visualStyle: string;
  coreProducts: string[];
  valuePropPositions: string[];
  brandRules: { id: string; rule: string; type: "do" | "dont"; locked: boolean }[];
  audienceHypotheses: string[];
  generatedAt: string;
}

export interface CampaignIdea {
  id: string;
  name: string;
  strategicInsight: string;
  targetAudience: string;
  coreMessage: string;
  suggestedChannels: string[];
  exampleAssets: string[];
  audienceFitScore: number;
  personaResonance: { personaId: string; personaName: string; score: number }[];
  goal: string;
  status: "idea" | "selected" | "live";
}

export interface CreativeAsset {
  id: string;
  campaignId: string;
  type: "instagram" | "tiktok" | "meta_ad" | "email" | "website_hero" | "product_image";
  title: string;
  copy: string;
  visualConcept: string;
  brandConsistencyScore: number;
  audienceResonanceScore: number;
  ctaQualityScore: number;
  tags: string[];
}

export interface AudiencePersona {
  id: string;
  name: string;
  tagline: string;
  age: number;
  location: string;
  occupation: string;
  income: string;
  lifestyle: string;
  aestheticPreferences: string[];
  shoppingBehavior: string;
  mediaDiet: string[];
  favoritePlatforms: string[];
  culturalReferences: string[];
  currentObsessions: string[];
  painPoints: string[];
  purchaseTriggers: string[];
  objections: string[];
  admiredBrands: string[];
  trustTriggers: string[];
  cringeTriggers: string[];
  discoveryMethods: string[];
  discountReaction: string;
  influencerReaction: string;
  scienceClaimReaction: string;
  sustainabilityReaction: string;
  avatar: string;
  colorAccent: string;
  evolutionStage: "stable" | "shifting" | "evolving";
  personaType: "target" | "peripheral";
}

export interface TrendSignal {
  id: string;
  title: string;
  description: string;
  sourceType: "social" | "news" | "competitor" | "search" | "retail" | "review";
  platform: string;
  affectedPersonaIds: string[];
  noticedByPersonaIds?: string[];
  impactLevel: "low" | "medium" | "high";
  marketingAdjustment: string;
  timestamp: string;
  category: string;
  url?: string;
}

export interface PersonaEvolutionEvent {
  id: string;
  personaId: string;
  timeframe: "last_week" | "today" | "emerging_next";
  obsession: string;
  context: string;
  signalId?: string;
}

export interface CampaignSimulation {
  id: string;
  campaignId: string;
  assetId: string;
  personaIds: string[];
  overallResonance: number;
  bestFitPersonaId: string;
  weakestFitPersonaId: string;
  highestRiskPhrase: string;
  recommendedRevisedCopy: string;
  reactions: PersonaReaction[];
  createdAt: string;
}

export interface PersonaReaction {
  personaId: string;
  personaName: string;
  immediateReaction: string;
  emotionalResponse: string;
  clickLikelihood: number;
  shareLikelihood: number;
  purchaseLikelihood: number;
  trustScore: number;
  cringeRisk: number;
  messageFitScore: number;
  voiceQuote: string;
  recommendations: string[];
}

export interface RewriteSuggestion {
  id: string;
  assetId: string;
  personaId?: string;
  mode: string;
  originalCopy: string;
  rewrittenCopy: string;
  changeExplanations: string[];
}

export interface AppState {
  brandDNA: BrandDNA | null;
  campaigns: CampaignIdea[];
  selectedCampaign: CampaignIdea | null;
  assets: CreativeAsset[];
  personas: AudiencePersona[];
  trendSignals: TrendSignal[];
  evolutionEvents: PersonaEvolutionEvent[];
  simulations: CampaignSimulation[];
  trendsApplied: boolean;
  onboardingComplete: boolean;
  currentStep: "landing" | "onboarding" | "brand" | "campaigns" | "studio" | "audience" | "simulations";
}
