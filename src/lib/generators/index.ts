import { BrandDNA, CampaignIdea, AudiencePersona, TrendSignal, CampaignSimulation, PersonaReaction, CreativeAsset } from "@/types";
import { mockBrandDNA } from "@/lib/mockData/mockBrandDNA";
import { mockCampaigns } from "@/lib/mockData/mockCampaigns";
import { mockPersonas } from "@/lib/mockData/mockPersonas";
import { mockTrendSignals } from "@/lib/mockData/mockTrendSignals";
import { mockAssets } from "@/lib/mockData/mockAssets";

// Real API hook: POST /api/brand-dna with { website, description, category, region, customerType }
export function generateBrandDNA(input: {
  website: string;
  description?: string;
  category?: string;
  region?: string;
  customerType?: string;
}): BrandDNA {
  return {
    ...mockBrandDNA,
    website: input.website,
    brandName: extractBrandName(input.website),
    targetRegion: input.region || mockBrandDNA.targetRegion,
    primaryCustomerType: input.customerType || mockBrandDNA.primaryCustomerType,
    generatedAt: new Date().toISOString(),
  };
}

function extractBrandName(url: string): string {
  const cleaned = url.replace(/https?:\/\//, "").replace(/^www\./, "").split(".")[0];
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1) + " Brand";
}

// Real API hook: POST /api/campaigns with brandDNA
export function generateCampaignIdeas(_brandDNA: BrandDNA): CampaignIdea[] {
  return mockCampaigns;
}

// Real API hook: POST /api/personas with brandDNA
export function generatePersonas(_brandDNA: BrandDNA): AudiencePersona[] {
  return mockPersonas;
}

// Real API hook: POST /api/trend-signals
export function fetchTrendSignals(): TrendSignal[] {
  return mockTrendSignals;
}

// Real API hook: POST /api/apply-trends with { personas, signals }
export function applyTrendSignals(
  personas: AudiencePersona[],
  signals: TrendSignal[]
): AudiencePersona[] {
  return personas.map((persona) => {
    const relevantSignals = signals.filter((s) =>
      s.affectedPersonaIds.includes(persona.id)
    );
    if (relevantSignals.length === 0) return persona;

    const highImpactSignal = relevantSignals.find((s) => s.impactLevel === "high");
    if (!highImpactSignal) return { ...persona, evolutionStage: "shifting" as const };

    const updatedObsessions = [
      highImpactSignal.category,
      ...persona.currentObsessions.slice(0, 2),
    ];

    return {
      ...persona,
      currentObsessions: updatedObsessions,
      evolutionStage: "evolving" as const,
    };
  });
}

// Real API hook: POST /api/simulate with { asset, personaIds }
export function simulateCampaign(
  asset: CreativeAsset,
  personas: AudiencePersona[]
): CampaignSimulation {
  const reactions: PersonaReaction[] = personas.map((persona) => {
    const isPeripheral = persona.personaType === "peripheral";

    if (isPeripheral) {
      // Peripheral personas have very low engagement with beauty brand campaigns
      const click    = Math.floor(Math.random() * 12) + 5;   // 5–17%
      const purchase = Math.floor(Math.random() * 8)  + 2;   // 2–10%
      const trust    = Math.floor(Math.random() * 15) + 15;  // 15–30%
      const cringe   = Math.floor(Math.random() * 20) + 45;  // 45–65%
      return {
        personaId: persona.id,
        personaName: persona.name,
        immediateReaction: getPeripheralReaction(persona),
        emotionalResponse: "Indifferent — this campaign wasn't made for them",
        clickLikelihood: click,
        shareLikelihood: Math.floor(click * 0.2),
        purchaseLikelihood: purchase,
        trustScore: trust,
        cringeRisk: cringe,
        messageFitScore: Math.floor(Math.random() * 18) + 8, // 8–26%
        voiceQuote: getPeripheralQuote(persona),
        recommendations: ["Not a target — no action needed for this segment"],
      };
    }

    const base = Math.floor(Math.random() * 20) + 60;
    const fit = asset.audienceResonanceScore;

    const personaFit: Record<string, number> = {
      "persona-mia": asset.tags.includes("ugc-style") ? 15 : asset.tags.includes("barrier") ? 10 : -5,
      "persona-anika": asset.tags.includes("educational") ? 12 : asset.tags.includes("conversion") ? -5 : 5,
      "persona-jasmine": asset.tags.includes("diversity") ? 20 : asset.tags.includes("real-skin") ? 15 : -10,
      "persona-claire": asset.tags.includes("simplicity") ? 18 : asset.tags.includes("conversion") ? 10 : -8,
      "persona-sofia": asset.tags.includes("barrier") ? 12 : asset.tags.includes("educational") ? 10 : 0,
    };

    const bonus = personaFit[persona.id] || 0;
    const click = Math.min(95, Math.max(20, base + bonus - 10));
    const purchase = Math.min(90, Math.max(15, click - 20 + Math.floor(Math.random() * 15)));
    const trust = Math.min(95, Math.max(20, fit + bonus - 5));
    const cringe = Math.max(5, 40 - bonus - Math.floor(Math.random() * 10));

    return {
      personaId: persona.id,
      personaName: persona.name,
      immediateReaction: getImmediateReaction(persona, asset),
      emotionalResponse: getEmotionalResponse(persona, asset),
      clickLikelihood: click,
      shareLikelihood: Math.floor(click * 0.6),
      purchaseLikelihood: purchase,
      trustScore: trust,
      cringeRisk: cringe,
      messageFitScore: Math.min(95, fit + bonus),
      voiceQuote: getVoiceQuote(persona, asset),
      recommendations: getRecommendations(persona, asset),
    };
  });

  const scores = reactions.map((r) => r.messageFitScore);
  const bestIdx = scores.indexOf(Math.max(...scores));
  const worstIdx = scores.indexOf(Math.min(...scores));

  return {
    id: `sim-${Date.now()}`,
    campaignId: asset.campaignId,
    assetId: asset.id,
    personaIds: personas.map((p) => p.id),
    overallResonance: Math.floor(scores.reduce((a, b) => a + b, 0) / scores.length),
    bestFitPersonaId: personas[bestIdx].id,
    weakestFitPersonaId: personas[worstIdx].id,
    highestRiskPhrase: extractRiskyPhrase(asset.copy),
    recommendedRevisedCopy: getRevisedCopy(asset),
    reactions,
    createdAt: new Date().toISOString(),
  };
}

// Real API hook: POST /api/rewrite with { asset, personaId, mode }
export function rewriteAsset(
  asset: CreativeAsset,
  mode: string
): { original: string; rewritten: string; explanations: string[] } {
  const rewrites: Record<string, { copy: string; explanations: string[] }> = {
    "More Mia": {
      copy: asset.copy
        .replace("We didn't retouch", "wait — they didn't retouch")
        .replace("Because skincare", "because skincare")
        .replace("Real results.", "real results tho."),
      explanations: [
        "Lowercased sentence starts to match Gen Z casual writing style",
        "Added 'tho' and 'wait' to mirror Mia's language patterns",
        "Shortened sentences to match TikTok caption rhythm",
      ],
    },
    "Less Cringe": {
      copy: asset.copy
        .replace(/\bglow up\b/gi, "skin improvement")
        .replace(/\btransform\b/gi, "support")
        .replace(/\bperfect skin\b/gi, "your skin, at its best"),
      explanations: [
        "Replaced 'glow up' — reads as overpromise to aware Gen Z buyers",
        "Changed 'transform' to 'support' — avoids aggressive before/after framing",
        "Softened 'perfect skin' claim to avoid trust penalty",
      ],
    },
    "More Educational": {
      copy: asset.copy + "\n\nThe science: ceramides are the mortar between your skin cells. Without them, moisture escapes and irritants get in. Lumi's formula delivers 3 types of ceramides in clinically effective concentrations.",
      explanations: [
        "Added ingredient mechanism — builds credibility with science-first personas (Sofia, Anika)",
        "Specific claim ('3 types of ceramides') adds authority",
        "No jargon — accessible to skincare curious, not just experts",
      ],
    },
    "More Conversion Focused": {
      copy: asset.copy + "\n\n→ Free shipping on orders over $35\n→ 30-day skin reset guarantee\n→ 4.8★ from 2,400+ reviews",
      explanations: [
        "Added social proof (reviews) — key conversion signal for Claire segment",
        "Guarantee reduces purchase risk — especially important for new customers",
        "Free shipping threshold creates intent to bundle (increases AOV)",
      ],
    },
    "More TikTok Native": {
      copy: "POV: you finally found a skincare brand that gets it 🫶\n\n" + asset.copy.split("\n").slice(0, 3).join("\n") + "\n\n#skintok #skincare #barrierrepair",
      explanations: [
        "Added POV hook — TikTok native format with highest retention rate",
        "Trimmed copy to match TikTok caption attention span (under 150 chars body)",
        "Added relevant hashtags for discoverability",
      ],
    },
  };

  const result = rewrites[mode] || rewrites["Less Cringe"];
  return {
    original: asset.copy,
    rewritten: result.copy,
    explanations: result.explanations,
  };
}

export function getAssets(): CreativeAsset[] {
  return mockAssets;
}

// Helpers
function getImmediateReaction(persona: AudiencePersona, asset: CreativeAsset): string {
  if (asset.tags.includes("diversity") && persona.id === "persona-jasmine") {
    return "Stopped scrolling — this actually shows my skin tone";
  }
  if (asset.tags.includes("ugc-style") && persona.id === "persona-mia") {
    return "Saved it immediately — this looks like a real person's skin";
  }
  if (asset.tags.includes("simplicity") && persona.id === "persona-claire") {
    return "Finally — a brand that gets I don't have 45 minutes";
  }
  if (asset.tags.includes("educational") && persona.id === "persona-sofia") {
    return "Screenshotted to look up those ingredients";
  }
  return "Paused to read — the copy felt relevant";
}

function getEmotionalResponse(persona: AudiencePersona, asset: CreativeAsset): string {
  const responses: Record<string, string> = {
    "persona-mia": "Relieved + curious — feels like it understands her current skin struggle",
    "persona-anika": "Interested but needs more proof — wants to verify the science",
    "persona-jasmine": "Seen + excited — this brand is actually including her",
    "persona-claire": "Relieved + skeptical — willing to try if someone she trusts vouches",
    "persona-sofia": "Curious + cautious — wants to research before committing",
  };
  return responses[persona.id] || "Neutral curiosity";
}

function getVoiceQuote(persona: AudiencePersona, asset: CreativeAsset): string {
  const quotes: Record<string, string[]> = {
    "persona-mia": [
      "Okay wait this is actually giving? Need someone with real acne-prone skin to try it tho",
      "The way I almost bought this but need to check the ingredient list first",
      "This is so much better than the 14-step routine content I keep seeing",
    ],
    "persona-anika": [
      "Love the approach but I need to see the clinical data before I'm sold",
      "This feels like a brand I could actually trust — but I'll check the Byrdie review first",
      "Finally a brand not screaming 'GLOW UP' at me",
    ],
    "persona-jasmine": [
      "PERIOD. This brand actually showed my skin tone. Rare.",
      "I'm literally already tagging my friends in this",
      "I need to know if this was tested on dark skin or just marketed to us",
    ],
    "persona-claire": [
      "Okay three steps I can do. Does my derm use this?",
      "This is the kind of thing I'd buy if someone I trust recommended it",
      "Less convinced by the aesthetic, more convinced by the simplicity promise",
    ],
    "persona-sofia": [
      "Looks pretty, but I need to see someone with real acne-prone skin use it",
      "The dupe hunt begins — is this better than The Ordinary?",
      "If the ceramide concentration is actually therapeutic I'm sold",
    ],
  };
  const options = quotes[persona.id] || ["This looks interesting"];
  return options[Math.floor(Math.random() * options.length)];
}

function getRecommendations(persona: AudiencePersona, asset: CreativeAsset): string[] {
  const recs: Record<string, string[]> = {
    "persona-mia": [
      "Add UGC-style before/after with real acne-prone skin",
      "Include a TikTok creator review hook",
      "Mention barrier repair explicitly — it's her current obsession",
    ],
    "persona-anika": [
      "Add a clinical study reference or dermatologist quote",
      "Include specific ingredient percentages",
      "Feature sustainability or sourcing information",
    ],
    "persona-jasmine": [
      "Show product on medium-to-deep skin tones prominently",
      "Explicitly mention tested on diverse skin types",
      "Feature a Black creator in the visual",
    ],
    "persona-claire": [
      "Lead with the simplicity promise: 'Under 4 minutes'",
      "Add a dermatologist recommendation badge",
      "Include subscribe & save or trial kit option",
    ],
    "persona-sofia": [
      "Add ingredient breakdown — niacinamide %, ceramide types",
      "Mention fragrance-free and non-comedogenic",
      "Price-anchor against a premium competitor",
    ],
  };
  return recs[persona.id] || ["Test with more specific audience targeting"];
}

function getPeripheralReaction(persona: AudiencePersona): string {
  const reactions: Record<string, string> = {
    "persona-marco":   "Scrolled past without stopping",
    "persona-linda":   "Glanced, didn't recognize the brand",
    "persona-tyler":   "Didn't see it — not on the platforms he uses",
    "persona-wei":     "Noticed it but already has a full routine",
    "persona-priya":   "Saw it but didn't see enough clinical evidence to stop",
    "persona-elena":   "Glanced but didn't connect — brand felt unfamiliar",
    "persona-david":   "Noticed the aesthetic but didn't feel addressed",
    "persona-autumn":  "Skipped — no sustainability claim visible",
    "persona-marcus":  "Passed — didn't see himself in the creative",
    "persona-heather": "Scrolled past — didn't see athletic use case",
    "persona-rebecca": "Paused briefly but messaging felt too young",
    "persona-jake":    "Didn't stop — not about acne",
    "persona-sandra":  "Won't see it — not on her platforms",
    "persona-nadia":   "Noticed the aesthetic but didn't click through",
    "persona-carol":   "Scrolled past — no fragrance-free signal visible",
    "persona-grace":   "Dismissed quickly — doesn't feel prestige enough",
    "persona-tom":     "Didn't see it — not on his platforms",
    "persona-ruth":    "Wasn't reached — wrong platform entirely",
  };
  return reactions[persona.id] ?? "Scrolled past without engaging";
}

function getPeripheralQuote(persona: AudiencePersona): string {
  const quotes: Record<string, string> = {
    "persona-marco":   "\"Not really my thing. My wife would probably know more about this.\"",
    "persona-linda":   "\"I've never heard of this brand. I'll stick with what I know.\"",
    "persona-tyler":   "\"Did I even see this? Might be something my girlfriend's into.\"",
    "persona-wei":     "\"I already have my routine sorted. Would need a compelling reason to switch.\"",
    "persona-priya":   "\"Nice branding but I didn't see anything about the clinical evidence.\"",
    "persona-elena":   "\"Pretty packaging, but I don't think this one is for me.\"",
    "persona-david":   "\"The aesthetic is nice but I'm not sure they know men use skincare too.\"",
    "persona-autumn":  "\"I'd need to check the EWG score and see if they have certifications first.\"",
    "persona-marcus":  "\"Didn't see anyone who looks like me using it.\"",
    "persona-heather": "\"Wouldn't hold up during a workout. I need something more practical.\"",
    "persona-rebecca": "\"Everything here skews young. I'm looking for something for where my skin is now.\"",
    "persona-jake":    "\"This isn't about acne, so I don't really need it.\"",
    "persona-sandra":  "\"I'd have to find this on Amazon. Don't think my Walmart carries it.\"",
    "persona-nadia":   "\"Love the look of it but it's out of my budget right now.\"",
    "persona-carol":   "\"I'd need to check every single ingredient before even considering it.\"",
    "persona-grace":   "\"It's not at the level I'd expect for something I'd actually use.\"",
    "persona-tom":     "\"I just need SPF. Not sure what else this is supposed to do for me.\"",
    "persona-ruth":    "\"I've never seen this on QVC. Probably not for someone my age.\"",
  };
  return quotes[persona.id] ?? "\"Not really sure this is for me.\"";
}

function extractRiskyPhrase(copy: string): string {
  const risky = ["transform", "perfect", "fix your skin", "glow up", "completely change"];
  for (const phrase of risky) {
    if (copy.toLowerCase().includes(phrase)) return `"${phrase}"`;
  }
  return '"repair" (verify it doesn\'t imply damage causation)';
}

function getRevisedCopy(asset: CreativeAsset): string {
  return asset.copy
    .replace(/transform/gi, "support")
    .replace(/fix your/gi, "restore your")
    .replace(/completely/gi, "gradually");
}
