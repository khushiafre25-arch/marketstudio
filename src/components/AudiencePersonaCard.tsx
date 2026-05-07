"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, TrendingUp, Zap } from "lucide-react";
import { AudiencePersona, TrendSignal } from "@/types";

interface AudiencePersonaCardProps {
  persona: AudiencePersona;
  relevantSignals?: TrendSignal[];
  trendsApplied?: boolean;
  expanded?: boolean;
  onToggle?: () => void;
}

const evolutionStyle: Record<string, { label: string; color: string; bg: string }> = {
  stable:   { label: "Stable",   color: "rgba(255,255,255,0.4)", bg: "rgba(255,255,255,0.05)" },
  shifting: { label: "Shifting", color: "#f0b429",               bg: "rgba(240,180,41,0.1)"   },
  evolving: { label: "Evolving", color: "#c8d96a",               bg: "rgba(200,217,106,0.1)"  },
};

export function AudiencePersonaCard({
  persona,
  relevantSignals = [],
  trendsApplied = false,
  expanded = false,
  onToggle,
}: AudiencePersonaCardProps) {
  const evStyle = evolutionStyle[persona.evolutionStage];
  const isPeripheral = persona.personaType === "peripheral";

  return (
    <motion.div
      layout
      className="rounded-2xl overflow-hidden cursor-pointer transition-colors"
      style={{
        background: isPeripheral ? "rgba(255,255,255,0.02)" : "#272727",
        border: trendsApplied && !isPeripheral
          ? "1px solid rgba(200,217,106,0.25)"
          : expanded
          ? "1px solid rgba(255,255,255,0.1)"
          : isPeripheral
          ? "1px dashed rgba(255,255,255,0.07)"
          : "1px solid rgba(255,255,255,0.06)",
        borderLeft: isPeripheral
          ? "3px dashed rgba(255,255,255,0.12)"
          : `3px solid ${persona.colorAccent}`,
        opacity: isPeripheral ? 0.75 : 1,
      }}
      onClick={onToggle}
    >
      {/* ── Always-visible summary row ── */}
      <div className="px-4 py-3 flex items-center gap-3">
        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
          style={{ background: isPeripheral ? "rgba(255,255,255,0.04)" : persona.colorAccent + "22" }}
        >
          {persona.avatar}
        </div>

        {/* Name + meta */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className="text-sm font-semibold"
              style={{ color: isPeripheral ? "rgba(255,255,255,0.55)" : "white" }}
            >
              {persona.name}
            </span>
            {isPeripheral ? (
              <span
                className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full"
                style={{ color: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.05)" }}
              >
                Peripheral
              </span>
            ) : (
              <span
                className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full"
                style={{ color: evStyle.color, background: evStyle.bg }}
              >
                {evStyle.label}
              </span>
            )}
            {!isPeripheral && relevantSignals.length > 0 && (
              <span
                className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full flex items-center gap-1"
                style={{ color: "#f0b429", background: "rgba(240,180,41,0.1)" }}
              >
                <TrendingUp className="w-2.5 h-2.5" />
                {relevantSignals.length}
              </span>
            )}
          </div>
          <p className="text-[10px] font-medium truncate mb-0.5" style={{ color: isPeripheral ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.5)" }}>
            {persona.tagline}
          </p>
          <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.25)" }}>
            {persona.age} · {persona.location}
          </p>
        </div>

        {/* Chips — obsessions for target, low-interest signal for peripheral */}
        <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
          {isPeripheral ? (
            <span
              className="text-[10px] px-2 py-0.5 rounded-full"
              style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.3)" }}
            >
              Low resonance
            </span>
          ) : (
            persona.currentObsessions.slice(0, 2).map((obs, i) => (
              <motion.span
                key={obs}
                initial={trendsApplied && i === 0 ? { scale: 0.8, opacity: 0 } : {}}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.08 }}
                className="text-[10px] px-2 py-0.5 rounded-full"
                style={
                  trendsApplied && i === 0
                    ? { background: "rgba(200,217,106,0.15)", color: "#c8d96a", boxShadow: "0 0 0 1px rgba(200,217,106,0.25)" }
                    : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }
                }
              >
                {trendsApplied && i === 0 && <Zap className="w-2.5 h-2.5 inline mr-0.5" />}
                {obs}
              </motion.span>
            ))
          )}
        </div>

        {/* Chevron */}
        <ChevronDown
          className="w-4 h-4 flex-shrink-0 transition-transform duration-200"
          style={{ color: "rgba(255,255,255,0.2)", transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </div>

      {/* ── Expanded detail panel ── */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div
              className="px-4 pb-4 pt-3 space-y-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {isPeripheral ? (
                /* ── Peripheral expanded view ── */
                <>
                  {/* Glimmer of interest callout */}
                  <div
                    className="rounded-xl p-3"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px dashed rgba(255,255,255,0.08)" }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "rgba(255,255,255,0.25)" }}>
                      Glimmer of Interest
                    </p>
                    <p className="text-xs italic leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                      {getGlimmer(persona)}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Section title="When They Might Buy" items={persona.purchaseTriggers} color="rgba(255,255,255,0.45)" />
                    <Section title="Why They Won't"      items={persona.objections}        color="rgba(255,255,255,0.3)" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <MiniField label="Discovery Path"   value={persona.discoveryMethods.join(", ")} />
                    <MiniField label="Discount Reaction" value={persona.discountReaction} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.2)" }}>
                      Their Brands
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {persona.admiredBrands.map((b) => (
                        <span key={b} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.35)" }}>
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* ── Target expanded view ── */
                <>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "rgba(255,255,255,0.25)" }}>
                      Current Obsessions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {persona.currentObsessions.map((obs, i) => (
                        <span
                          key={obs}
                          className="text-[10px] px-2 py-0.5 rounded-full"
                          style={
                            trendsApplied && i === 0
                              ? { background: "rgba(200,217,106,0.12)", color: "#c8d96a" }
                              : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.55)" }
                          }
                        >
                          {obs}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Section title="Trust Triggers"    items={persona.trustTriggers}                color="#c8d96a" />
                    <Section title="Cringe Triggers"   items={persona.cringeTriggers}               color="#ef4444" />
                    <Section title="Pain Points"       items={persona.painPoints.slice(0, 3)}       color="#f0b429" />
                    <Section title="Purchase Triggers" items={persona.purchaseTriggers.slice(0, 3)} color="#818cf8" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <MiniField label="Influencer Reaction" value={persona.influencerReaction} />
                    <MiniField label="Science Claims"      value={persona.scienceClaimReaction} />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "rgba(255,255,255,0.25)" }}>
                      Admired Brands
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {persona.admiredBrands.map((b) => (
                        <span key={b} className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.45)" }}>
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {trendsApplied && relevantSignals.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl p-3"
                      style={{ background: "rgba(200,217,106,0.05)", border: "1px solid rgba(200,217,106,0.12)" }}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "#c8d96a" }}>
                        Active Cultural Signals
                      </p>
                      {relevantSignals.slice(0, 2).map((sig) => (
                        <div key={sig.id} className="flex items-start gap-2 mb-2 last:mb-0">
                          <TrendingUp className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: "#c8d96a" }} />
                          <div>
                            <p className="text-xs font-medium" style={{ color: "rgba(200,217,106,0.85)" }}>{sig.title}</p>
                            <p className="text-[10px] mt-0.5" style={{ color: "rgba(200,217,106,0.55)" }}>{sig.marketingAdjustment}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function getGlimmer(persona: AudiencePersona): string {
  const glimmers: Record<string, string> = {
    "persona-marco":   "\"My daughter keeps talking about some barrier serum. If she sends me a link and it's under twenty bucks I'd probably just grab it for her birthday.\"",
    "persona-linda":   "\"I saw it in my daughter's bathroom and asked what it was. She explained the barrier repair thing and I thought — actually, that sounds sensible. I still won't switch. But I see why people like it.\"",
    "persona-tyler":   "\"My girlfriend mentioned something called Lumi. If she tells me to buy it I'll buy it. Honestly I'd just search 'lumi skincare' and click the first link.\"",
    "persona-wei":     "\"I already have a full routine from Korean brands I've used for years. But if a Western brand could match that texture and pH at a similar price point, I'd at least try a sample.\"",
    "persona-priya":   "\"I'd need to see clinical evidence on hyperpigmentation for South Asian skin specifically. If that data exists and the formula checks out, I'd actually switch.\"",
    "persona-elena":   "\"My sister showed me this brand on Instagram and the packaging was really pretty. I'd try it as a gift for her if it's at Target or under thirty dollars.\"",
    "persona-david":   "\"I've been looking for something fragrance-free and effective that doesn't feel like it was designed for my girlfriend. If the Reddit community vouches for it, I'd absolutely try it.\"",
    "persona-autumn":  "\"I checked the EWG score and it's clean. If they had refillable packaging I'd be a customer. Right now I'm watching to see if they follow through on the sustainability claims.\"",
    "persona-marcus":  "\"My wife uses it and keeps saying my skin needs it. I've been putting it off but honestly, if there's a version that works for my skin type without white cast, I'm open.\"",
    "persona-heather": "\"I need to know if it survives a 90-minute outdoor run. If the SPF works for athletic use and doesn't break me out, I'd add it to my kit immediately.\"",
    "persona-rebecca": "\"Finally something that acknowledges skin doesn't stop changing at 30. I'd ask my dermatologist about it at my next appointment.\"",
    "persona-jake":    "\"Reddit said it was good for acne. If it's under fifteen bucks at CVS I'll just grab it next time I'm there.\"",
    "persona-sandra":  "\"I saw an ad for it on Facebook. If I can get it on Amazon Prime with free shipping and it's not too expensive, I'd try it.\"",
    "persona-nadia":   "\"The packaging is beautiful and the ingredients actually check out. The price is a stretch for me right now but I have it saved. I'll buy it on the next sale.\"",
    "persona-carol":   "\"My doctor said it might be safe given my history, but I'd want to see the full ingredient list first. No fragrance is a good start.\"",
    "persona-grace":   "\"I've heard it mentioned at the spa. If it were carried at Violet Grey or Net-a-Porter I'd consider it — the science sounds credible but I need it in the right context.\"",
    "persona-tom":     "\"My dermatologist actually mentioned this when I asked about SPF for hiking. I'd try it if it's water-resistant and doesn't feel like I'm wearing sunscreen.\"",
    "persona-ruth":    "\"My daughter keeps saying I should try something new. If it was on QVC with a proper demonstration, I might order one to try.\"",
  };
  return glimmers[persona.id] ?? "\"I've seen it around. Not really for me, but I can see why someone would use it.\"";
}

function Section({ title, items, color }: { title: string; items: string[]; color: string }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.25)" }}>{title}</p>
      <div className="space-y-1">
        {items.map((item, i) => (
          <p key={i} className="text-[10px] px-2 py-1 rounded-lg leading-snug" style={{ background: color + "10", color: color + "bb" }}>
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

function MiniField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.25)" }}>{label}</p>
      <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>{value}</p>
    </div>
  );
}
