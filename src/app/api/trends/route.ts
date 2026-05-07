import { NextRequest, NextResponse } from "next/server";
import { TrendSignal } from "@/types";

// ─── Classifiers ────────────────────────────────────────────────────────────

const PERSONA_KEYWORDS: Record<string, string[]> = {
  "persona-mia":     ["gen z", "tiktok", "teen", "barrier repair", "korean skincare", "glass skin", "glazed", "affordable", "dupe", "slugging", "clean girl"],
  "persona-anika":   ["millennial", "wellness", "clean beauty", "sustainable", "clinical", "adaptogens", "microbiome", "skin cycling", "ingredient"],
  "persona-jasmine": ["melanin", "dark skin", "diversity", "inclusive", "hyperpigmentation", "spf for dark", "representation", "black skin", "shade range"],
  "persona-claire":  ["simple routine", "busy", "minimal", "efficiency", "dermatologist", "gentle", "quick", "4 steps", "time-saving", "retinol"],
  "persona-sofia":   ["budget", "affordable", "dupe", "student", "niacinamide", "the ordinary", "reddit skincare", "value", "cost-per-use"],
  "persona-wei":     ["asian beauty", "k-beauty", "korean skincare", "centella", "snail mucin", "low ph", "layering", "skincare routine steps"],
  "persona-priya":   ["hyperpigmentation", "south asian", "dark spots", "vitamin c serum", "tranexamic acid", "brightening", "uneven skin tone"],
  "persona-autumn":  ["vegan", "sustainable", "cruelty-free", "eco", "organic", "natural beauty", "refillable", "b corp", "leaping bunny", "clean ingredients"],
  "persona-marcus":  ["black men", "men skincare", "razor bumps", "ingrown hairs", "representation men", "spf for men", "melanin men"],
  "persona-heather": ["spf workout", "gym skincare", "athletic skincare", "sweat-resistant", "outdoor spf", "mineral spf", "non-comedogenic sport"],
  "persona-rebecca": ["perimenopause", "menopause", "hormonal acne", "peptides", "retinoid", "loss of elasticity", "mature skin", "anti-aging 50s"],
  "persona-carol":   ["fragrance-free", "sensitive skin", "hypoallergenic", "chemotherapy skin", "post-cancer", "oncology skin", "safe skincare"],
  "persona-grace":   ["luxury skincare", "prestige beauty", "growth factors", "augustinus bader", "la mer", "longevity skincare", "nad+"],
  "persona-tom":     ["outdoor sunscreen", "mineral sunscreen", "reef-safe", "water-resistant spf", "hiking skincare", "athlete skincare"],
  "persona-ruth":    ["anti-aging 70s", "qvc beauty", "olay regenerist", "age spots", "crepey skin", "senior skincare"],
  "persona-elena":   ["latina beauty", "hispanic beauty", "warm undertone", "telenovela", "affordable beauty target"],
  "persona-david":   ["men fragrance-free", "male skincare routine", "gender-neutral skincare", "men moisturizer"],
  "persona-nadia":   ["quiet luxury beauty", "aesthetic skincare", "capsule skincare", "luxury dupe"],
  "persona-jake":    ["acne teen", "teenage acne", "oil control", "face wash acne", "benzoyl peroxide"],
  "persona-sandra":  ["walmart beauty", "drugstore skincare", "budget moisturizer", "simple skincare"],
};

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  "Ingredient Trend":        ["ingredient", "ceramide", "niacinamide", "retinol", "hyaluronic", "vitamin c", "spf", "peptide", "bakuchiol", "pha", "aha", "bha", "snail mucin", "centella", "tranexamic"],
  "Competitor Intelligence": ["brand launch", "new product", "celebrity skincare", "collaboration", "limited edition", "brand drops", "brand news"],
  "Cultural Moment":         ["viral", "trending", "tiktok trend", "challenge", "hype", "going viral", "fyp", "best seller"],
  "Language Shift":          ["slang", "aesthetic", "vibe", "era", "coded", "giving", "slay", "new term", "replacing"],
  "Market Opportunity":      ["dupe", "affordable alternative", "budget option", "price drop", "value", "under $20", "best sellers", "amazon"],
  "Science Trend":           ["study", "research", "clinical trial", "dermatologist recommends", "science", "proven", "fda", "clinical data"],
  "Inclusion Signal":        ["diversity", "inclusive", "representation", "melanin", "shade range", "all skin tones", "textured skin"],
  "Creative Intelligence":   ["ugc", "influencer", "creator", "unfiltered", "authentic", "real skin", "no filter", "real results"],
  "Retail Signal":           ["best seller", "sold out", "amazon", "sephora", "top rated", "trending product"],
};

function detectPersonas(text: string): string[] {
  const lower = text.toLowerCase();
  return Object.entries(PERSONA_KEYWORDS)
    .filter(([, kws]) => kws.some((kw) => lower.includes(kw)))
    .map(([id]) => id);
}

function detectCategory(text: string): string {
  const lower = text.toLowerCase();
  for (const [cat, kws] of Object.entries(CATEGORY_KEYWORDS)) {
    if (kws.some((kw) => lower.includes(kw))) return cat;
  }
  return "Beauty Trend";
}

function detectImpact(engagementScore: number): "high" | "medium" | "low" {
  if (engagementScore > 1000) return "high";
  if (engagementScore > 200)  return "medium";
  return "low";
}

function generateAdjustment(title: string, category: string): string {
  const adjustments: Record<string, string> = {
    "Ingredient Trend":        "Feature this ingredient in educational content. Explain how your formulation relates — ingredient transparency outperforms claims.",
    "Competitor Intelligence": "Monitor audience reaction closely. Consider positioning your brand's key differentiators in response this week.",
    "Cultural Moment":         "Fast-turnaround content referencing this signal will outperform evergreen posts. Keep tone native to the platform it originated on.",
    "Language Shift":          "Update copy to reflect this language shift. Test new phrasing in story/reel captions before committing to paid creative.",
    "Market Opportunity":      "Price-conscious messaging could capture this audience. Emphasize value, trial sizes, or starter kits.",
    "Science Trend":           "Lean into clinical language and ingredient transparency. Your audience is researching — meet them with clear, honest science.",
    "Inclusion Signal":        "Audit current creative for diverse skin tone representation in actual product demos, not just campaign imagery.",
    "Creative Intelligence":   "Shift budget toward UGC-style content. Authentic, unfiltered creative is outperforming polished brand imagery right now.",
    "Retail Signal":           "Benchmark your top SKUs against category best sellers. If a product type is trending, ensure yours is discoverable on those same shelves.",
    "Beauty Trend":            "Stay aware of how this shifts consumer expectations. Relevant creative this week should acknowledge or reflect this signal.",
  };
  return adjustments[category] ?? adjustments["Beauty Trend"];
}

function shortId(str: string): string {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36).slice(0, 8);
}

// ─── XML / RSS helpers ───────────────────────────────────────────────────────

function decodeHTMLEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&#\d+;/g, "");
}

function extractXMLTag(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`, "i"));
  if (!m) return "";
  return decodeHTMLEntities(m[1]).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function parseRSSItems(xml: string) {
  const items = xml.match(/<item>([\s\S]*?)<\/item>/g) ?? [];
  return items.map((item) => ({
    title:       extractXMLTag(item, "title"),
    link:        extractXMLTag(item, "link"),
    description: extractXMLTag(item, "description"),
    pubDate:     extractXMLTag(item, "pubDate"),
  }));
}

// ─── Source: Reddit ──────────────────────────────────────────────────────────

async function fetchSubreddit(sub: string): Promise<TrendSignal[]> {
  try {
    const res = await fetch(`https://www.reddit.com/r/${sub}/hot.json?limit=10`, {
      headers: { "User-Agent": "MarketStudio:prototype:v1.0 (contact: demo@marketstudio.app)" },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    const posts = (json?.data?.children ?? []) as Array<{
      data: { id: string; title: string; selftext: string; score: number; subreddit: string; created_utc: number; url?: string; permalink?: string };
    }>;
    return posts
      .filter((p) => p.data.score > 30 && p.data.title.length > 10)
      .slice(0, 5)
      .map((p): TrendSignal => {
        const text = `${p.data.title} ${p.data.selftext?.slice(0, 300)}`;
        const category = detectCategory(text);
        const personaIds = detectPersonas(text);
        const externalUrl = p.data.url && !p.data.url.includes("reddit.com") ? p.data.url : undefined;
        const redditUrl = p.data.permalink ? `https://reddit.com${p.data.permalink}` : `https://reddit.com/r/${sub}/comments/${p.data.id}`;
        return {
          id: `reddit-${p.data.id}`,
          title: p.data.title,
          description: p.data.selftext?.trim().slice(0, 220) || `Trending in r/${sub} with ${p.data.score} upvotes.`,
          sourceType: "social",
          platform: `Reddit · r/${sub}`,
          affectedPersonaIds: personaIds.length ? personaIds : ["persona-mia", "persona-sofia"],
          noticedByPersonaIds: personaIds.slice(0, 3),
          impactLevel: detectImpact(p.data.score),
          marketingAdjustment: generateAdjustment(p.data.title, category),
          timestamp: new Date(p.data.created_utc * 1000).toISOString(),
          category,
          url: externalUrl ?? redditUrl,
        };
      });
  } catch { return []; }
}

// ─── Source: Google News RSS ─────────────────────────────────────────────────

function extractGNewsSource(rawDesc: string): string {
  const decoded = decodeHTMLEntities(rawDesc);
  const m = decoded.match(/<font[^>]*>([\s\S]*?)<\/font>/i);
  if (m) return m[1].replace(/<[^>]+>/g, "").trim();
  return "Beauty News";
}

async function fetchGoogleNewsRSS(query: string): Promise<TrendSignal[]> {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; MarketStudio/1.0)" },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const rawItems = (xml.match(/<item>([\s\S]*?)<\/item>/g) ?? []).slice(0, 5).map((item) => {
      const descMatch = item.match(/<description[^>]*>([\s\S]*?)<\/description>/i);
      return {
        title:   extractXMLTag(item, "title"),
        pubDate: extractXMLTag(item, "pubDate"),
        link:    extractXMLTag(item, "link"),
        source:  extractGNewsSource(descMatch ? descMatch[1] : ""),
      };
    });
    return rawItems
      .filter((i) => i.title && !i.title.startsWith("<"))
      .map((item): TrendSignal => {
        const category = detectCategory(item.title);
        const personaIds = detectPersonas(item.title);
        return {
          id: `gnews-rss-${shortId(item.link || item.title)}`,
          title: item.title,
          description: `Reported by ${item.source}.`,
          sourceType: "news",
          platform: `Google News · ${item.source}`,
          affectedPersonaIds: personaIds.length ? personaIds : ["persona-anika", "persona-claire"],
          noticedByPersonaIds: personaIds.slice(0, 3),
          impactLevel: "medium",
          marketingAdjustment: generateAdjustment(item.title, category),
          timestamp: item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString(),
          category,
          url: item.link || undefined,
        };
      });
  } catch { return []; }
}

// ─── Source: Beauty press RSS feeds (Allure, Byrdie, WWD, Glossy, etc.) ─────

const BEAUTY_PRESS_FEEDS = [
  { url: "https://www.allure.com/feed/rss",                   name: "Allure"             },
  { url: "https://www.byrdie.com/rss",                        name: "Byrdie"             },
  { url: "https://wwd.com/beauty-industry-news/feed/",        name: "WWD Beauty"         },
  { url: "https://www.glossy.co/beauty/rss",                  name: "Glossy"             },
  { url: "https://beautyindependent.com/feed/",               name: "Beauty Independent" },
  { url: "https://www.cosmopolitan.com/style-beauty/rss/",    name: "Cosmopolitan"       },
  { url: "https://www.refinery29.com/en-us/beauty/rss",       name: "Refinery29"         },
  { url: "https://intothegloss.com/feed",                     name: "Into The Gloss"     },
];

async function fetchBeautyPressRSS(feedUrl: string, sourceName: string): Promise<TrendSignal[]> {
  try {
    const res = await fetch(feedUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36" },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = parseRSSItems(xml).filter((i) => i.title).slice(0, 5);
    return items.map((item): TrendSignal => {
      const text = `${item.title} ${item.description}`;
      const category = detectCategory(text);
      const personaIds = detectPersonas(text);
      return {
        id: `press-${shortId(sourceName + (item.link || item.title))}`,
        title: item.title,
        description: item.description?.slice(0, 220) || `From ${sourceName}.`,
        sourceType: "news",
        platform: sourceName,
        affectedPersonaIds: personaIds.length ? personaIds : ["persona-anika", "persona-claire"],
        noticedByPersonaIds: personaIds.slice(0, 3),
        impactLevel: "medium",
        marketingAdjustment: generateAdjustment(item.title, category),
        timestamp: item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString(),
        category,
        url: item.link || undefined,
      };
    });
  } catch { return []; }
}

// ─── Source: Amazon Best Sellers Beauty (RSS, no key) ────────────────────────

async function fetchAmazonBestSellers(): Promise<TrendSignal[]> {
  const url = "https://www.amazon.com/gp/rss/bestsellers/beauty/ref=zg_bs_beauty_rsslink";
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36" },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = parseRSSItems(xml).filter((i) => i.title).slice(0, 8);
    return items.map((item, idx): TrendSignal => {
      const category = detectCategory(item.title);
      const personaIds = detectPersonas(item.title);
      return {
        id: `amazon-${shortId(item.link || item.title + idx)}`,
        title: `Best Seller #${idx + 1}: ${item.title}`,
        description: item.description?.slice(0, 220) || `Currently in Amazon Beauty Best Sellers.`,
        sourceType: "retail",
        platform: "Amazon Best Sellers",
        affectedPersonaIds: personaIds.length ? personaIds : ["persona-mia", "persona-sofia"],
        noticedByPersonaIds: personaIds.slice(0, 3),
        impactLevel: idx < 3 ? "high" : "medium",
        marketingAdjustment: generateAdjustment(item.title, "Retail Signal"),
        timestamp: new Date().toISOString(),
        category: "Retail Signal",
        url: item.link || undefined,
      };
    });
  } catch { return []; }
}

// ─── Source: Google Daily Trends RSS (beauty-filtered, no key) ───────────────

const BEAUTY_FILTER_KEYWORDS = [
  "skin", "beauty", "makeup", "hair", "nail", "moisturizer", "serum", "spf", "sunscreen",
  "cleanser", "toner", "retinol", "vitamin c", "collagen", "foundation", "mascara",
  "skincare", "face", "glow", "acne", "cosmetic", "lotion", "cream", "concealer",
  "blush", "lipstick", "eyeshadow", "dermatologist", "ingredient", "dupe",
];

async function fetchGoogleDailyTrends(): Promise<TrendSignal[]> {
  const url = "https://trends.google.com/trending/rss?geo=US";
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; MarketStudio/1.0)" },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = parseRSSItems(xml);
    const beautyItems = items
      .filter((item) => {
        const lower = `${item.title} ${item.description}`.toLowerCase();
        return BEAUTY_FILTER_KEYWORDS.some((kw) => lower.includes(kw));
      })
      .slice(0, 5);
    return beautyItems.map((item): TrendSignal => {
      const category = detectCategory(item.title);
      const personaIds = detectPersonas(item.title);
      return {
        id: `gtrends-${shortId(item.title)}`,
        title: `Trending: ${item.title}`,
        description: item.description?.slice(0, 220) || "Trending across Google Search in the US.",
        sourceType: "search",
        platform: "Google Trends",
        affectedPersonaIds: personaIds.length ? personaIds : ["persona-mia", "persona-anika"],
        noticedByPersonaIds: personaIds.slice(0, 3),
        impactLevel: "high",
        marketingAdjustment: generateAdjustment(item.title, category),
        timestamp: item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString(),
        category,
        url: item.link || `https://trends.google.com/trends/explore?q=${encodeURIComponent(item.title)}&geo=US`,
      };
    });
  } catch { return []; }
}

// ─── Source: YouTube Data API v3 (free 10k units/day — set YOUTUBE_API_KEY) ──

async function fetchYouTube(query: string): Promise<TrendSignal[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return [];
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&order=viewCount&maxResults=8&relevanceLanguage=en&regionCode=US&key=${key}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return ((json?.items ?? []) as Array<{
      id: { videoId: string };
      snippet: { title: string; description: string; publishedAt: string; channelTitle: string };
    }>)
      .filter((item) => item.snippet?.title)
      .slice(0, 6)
      .map((item): TrendSignal => {
        const text = `${item.snippet.title} ${item.snippet.description}`;
        const category = detectCategory(text);
        const personaIds = detectPersonas(text);
        return {
          id: `yt-${item.id.videoId}`,
          title: item.snippet.title,
          description: `Trending on YouTube · ${item.snippet.channelTitle}.`,
          sourceType: "social",
          platform: `YouTube · ${item.snippet.channelTitle}`,
          affectedPersonaIds: personaIds.length ? personaIds : ["persona-mia", "persona-sofia"],
          noticedByPersonaIds: personaIds.slice(0, 3),
          impactLevel: "medium",
          marketingAdjustment: generateAdjustment(item.snippet.title, category),
          timestamp: item.snippet.publishedAt,
          category,
          url: `https://youtube.com/watch?v=${item.id.videoId}`,
        };
      });
  } catch { return []; }
}

// ─── Source: Currents API (free 200 req/day — set CURRENTS_API_KEY) ──────────

async function fetchCurrentsAPI(query: string): Promise<TrendSignal[]> {
  const key = process.env.CURRENTS_API_KEY;
  if (!key) return [];
  const url = `https://api.currentsapi.services/v1/search?apiKey=${key}&keywords=${encodeURIComponent(query)}&language=en&limit=10`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return ((json?.news ?? []) as Array<{ id: string; title: string; description: string; url: string; published: string }>)
      .filter((a) => a.title)
      .slice(0, 8)
      .map((a): TrendSignal => {
        const text = `${a.title} ${a.description ?? ""}`;
        const category = detectCategory(text);
        const personaIds = detectPersonas(text);
        return {
          id: `currents-${shortId(a.url || a.id)}`,
          title: a.title,
          description: a.description?.slice(0, 220) ?? "",
          sourceType: "news",
          platform: "Currents",
          affectedPersonaIds: personaIds,
          noticedByPersonaIds: personaIds.slice(0, 3),
          impactLevel: "medium",
          marketingAdjustment: generateAdjustment(a.title, category),
          timestamp: a.published,
          category,
          url: a.url,
        };
      });
  } catch { return []; }
}

// ─── Source: NewsAPI.org (set NEWSAPI_KEY in .env.local) ─────────────────────

async function fetchNewsAPI(query: string): Promise<TrendSignal[]> {
  const key = process.env.NEWSAPI_KEY;
  if (!key) return [];
  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=en&sortBy=publishedAt&pageSize=10&apiKey=${key}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];
  const json = await res.json();
  return ((json?.articles ?? []) as Array<{ title: string; description: string; url: string; source: { name: string }; publishedAt: string }>)
    .filter((a) => a.title && !a.title.includes("[Removed]"))
    .slice(0, 8)
    .map((a): TrendSignal => {
      const text = `${a.title} ${a.description ?? ""}`;
      const category = detectCategory(text);
      const personaIds = detectPersonas(text);
      return {
        id: `newsapi-${shortId(a.url)}`,
        title: a.title,
        description: a.description?.slice(0, 220) ?? "",
        sourceType: "news",
        platform: a.source?.name ?? "NewsAPI",
        affectedPersonaIds: personaIds,
        noticedByPersonaIds: personaIds.slice(0, 3),
        impactLevel: "medium",
        marketingAdjustment: generateAdjustment(a.title, category),
        timestamp: a.publishedAt,
        category,
        url: a.url,
      };
    });
}

// ─── Source: The Guardian (set GUARDIAN_KEY — free) ──────────────────────────

async function fetchGuardian(query: string): Promise<TrendSignal[]> {
  const key = process.env.GUARDIAN_KEY;
  if (!key) return [];
  const url = `https://content.guardianapis.com/search?q=${encodeURIComponent(query)}&show-fields=trailText&page-size=8&order-by=newest&api-key=${key}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];
  const json = await res.json();
  return ((json?.response?.results ?? []) as Array<{ id: string; webTitle: string; fields?: { trailText?: string }; webPublicationDate: string }>)
    .slice(0, 6)
    .map((r): TrendSignal => {
      const desc = r.fields?.trailText?.replace(/<[^>]+>/g, "").slice(0, 220) ?? "";
      const text = `${r.webTitle} ${desc}`;
      const category = detectCategory(text);
      const personaIds = detectPersonas(text);
      return {
        id: `guardian-${shortId(r.id)}`,
        title: r.webTitle,
        description: desc,
        sourceType: "news",
        platform: "The Guardian",
        affectedPersonaIds: personaIds,
        noticedByPersonaIds: personaIds.slice(0, 3),
        impactLevel: "medium",
        marketingAdjustment: generateAdjustment(r.webTitle, category),
        timestamp: r.webPublicationDate,
        category,
        url: `https://www.theguardian.com/${r.id}`,
      };
    });
}

// ─── Source: GNews (set GNEWS_KEY — free 100/day) ────────────────────────────

async function fetchGNews(query: string): Promise<TrendSignal[]> {
  const key = process.env.GNEWS_KEY;
  if (!key) return [];
  const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&lang=en&max=10&sortby=publishedAt&token=${key}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];
  const json = await res.json();
  return ((json?.articles ?? []) as Array<{ title: string; description: string; url: string; source: { name: string }; publishedAt: string }>)
    .slice(0, 6)
    .map((a): TrendSignal => {
      const text = `${a.title} ${a.description ?? ""}`;
      const category = detectCategory(text);
      const personaIds = detectPersonas(text);
      return {
        id: `gnews-${shortId(a.url)}`,
        title: a.title,
        description: a.description?.slice(0, 220) ?? "",
        sourceType: "news",
        platform: a.source?.name ?? "GNews",
        affectedPersonaIds: personaIds,
        noticedByPersonaIds: personaIds.slice(0, 3),
        impactLevel: "medium",
        marketingAdjustment: generateAdjustment(a.title, category),
        timestamp: a.publishedAt,
        category,
        url: a.url,
      };
    });
}

// ─── Route handler ───────────────────────────────────────────────────────────

const REDDIT_SUBS = [
  "SkincareAddiction", "AsianBeauty", "beauty", "MakeupAddiction",
  "30PlusSkinCare", "tretinoin", "malegrooming", "NaturalBeauty", "Makeup",
];

const NEWS_QUERIES = [
  "skincare trends", "beauty TikTok viral", "skin barrier repair", "clean beauty ingredients",
];

type SourceTag = "reddit" | "googleNews" | "beautyPress" | "amazon" | "googleTrends" | "newsAPI" | "guardian" | "gnews" | "youtube" | "currents";

export async function GET(_req: NextRequest) {
  try {
    const fetches: Array<{ tag: SourceTag; promise: Promise<TrendSignal[]> }> = [
      // ── No-key sources ─────────────────────────────────────────────────────
      ...REDDIT_SUBS.map((sub) => ({ tag: "reddit" as SourceTag, promise: fetchSubreddit(sub) })),
      ...NEWS_QUERIES.map((q)  => ({ tag: "googleNews" as SourceTag, promise: fetchGoogleNewsRSS(q) })),
      ...BEAUTY_PRESS_FEEDS.map((f) => ({ tag: "beautyPress" as SourceTag, promise: fetchBeautyPressRSS(f.url, f.name) })),
      { tag: "amazon",       promise: fetchAmazonBestSellers() },
      { tag: "googleTrends", promise: fetchGoogleDailyTrends() },
      // ── Free-tier keyed sources ────────────────────────────────────────────
      { tag: "youtube",  promise: fetchYouTube("skincare beauty tiktok trending 2025") },
      { tag: "currents", promise: fetchCurrentsAPI("skincare beauty wellness") },
      { tag: "newsAPI",  promise: fetchNewsAPI("skincare OR beauty OR \"skin barrier\" OR \"TikTok beauty\"") },
      { tag: "guardian", promise: fetchGuardian("beauty skincare wellness") },
      { tag: "gnews",    promise: fetchGNews("skincare trends beauty") },
    ];

    const settled = await Promise.allSettled(fetches.map((f) => f.promise));

    const all: TrendSignal[] = [];
    const sourceStatus: Record<SourceTag, boolean> = {
      reddit: false, googleNews: false, beautyPress: false, amazon: false,
      googleTrends: false, newsAPI: false, guardian: false, gnews: false,
      youtube: false, currents: false,
    };

    settled.forEach((r, i) => {
      if (r.status === "fulfilled" && r.value.length > 0) {
        all.push(...r.value);
        sourceStatus[fetches[i].tag] = true;
      }
    });

    const seen = new Set<string>();
    const deduped = all
      .filter((s) => {
        const key = s.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 35);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 50);

    return NextResponse.json({
      signals: deduped,
      meta: { total: deduped.length, fetchedAt: new Date().toISOString(), sources: sourceStatus },
    });
  } catch (err) {
    console.error("[/api/trends] Unhandled error:", err);
    const empty: Record<SourceTag, boolean> = {
      reddit: false, googleNews: false, beautyPress: false, amazon: false,
      googleTrends: false, newsAPI: false, guardian: false, gnews: false,
      youtube: false, currents: false,
    };
    return NextResponse.json(
      { error: "Failed to fetch trend signals", signals: [], meta: { total: 0, fetchedAt: new Date().toISOString(), sources: empty } },
      { status: 500 }
    );
  }
}
