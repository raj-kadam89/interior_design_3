import { useMemo, useState } from "react";
import { Calculator, Check, MessageCircle, Sparkles } from "lucide-react";
import {
  ESTIMATOR_SCOPES,
  ESTIMATOR_SPACES,
  ESTIMATOR_TIERS,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
} from "../data/studioData";

export default function CostEstimator() {
  const [spaceId, setSpaceId] = useState("3bhk");
  const [tierId, setTierId] = useState("signature");
  const [selectedScopes, setSelectedScopes] = useState([
    "kitchen",
    "wardrobes",
    "ceiling",
    "living",
  ]);

  const activeSpace =
    ESTIMATOR_SPACES.find((s) => s.id === spaceId) || ESTIMATOR_SPACES[1];
  const activeTier =
    ESTIMATOR_TIERS.find((t) => t.id === tierId) || ESTIMATOR_TIERS[1];

  const toggleScope = (id) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const scopeAdd = ESTIMATOR_SCOPES.filter((s) =>
      selectedScopes.includes(s.id)
    ).reduce((sum, s) => sum + s.addLakhs, 0);
    const raw = (activeSpace.baseLakhs + scopeAdd * 0.65) * activeTier.multiplier;
    const low = Math.max(3.5, Math.round(raw * 0.9 * 2) / 2);
    const high = Math.round(raw * 1.15 * 2) / 2;
    return { low, high };
  }, [activeSpace, activeTier, selectedScopes]);

  const handleSendEstimate = () => {
    const scopeNames = ESTIMATOR_SCOPES.filter((s) =>
      selectedScopes.includes(s.id)
    ).map((s) => s.label);

    const lines = [
      `Hello *${STUDIO_CONFIG.name}*! I used your Interior Cost Estimator.`,
      "",
      `*Property Type:* ${activeSpace.label}`,
      `*Finish Tier:* ${activeTier.label}`,
      `*Scope:* ${scopeNames.length > 0 ? scopeNames.join(", ") : "Full Consultation"}`,
      `*Estimated Range:* ₹${estimate.low}L – ₹${estimate.high}L`,
      `*Approx Timeline:* ${activeSpace.weeks}`,
      "",
      `Please share a detailed breakdown & book a site visit. Thank you!`,
    ];

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="estimator" className="border-t border-white/8 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A26A]">
            <Calculator className="h-3.5 w-3.5" />
            Instant Interior Budget Calculator
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#F5F1EA] sm:text-4xl">
            Get a Realistic Budget Range in 15 Seconds
          </h2>
          <p className="mt-2 text-sm text-[#A6A198]">
            Zero typing — just tap your home size, finish quality, and rooms to see an honest turnkey estimate.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Controls */}
          <div className="space-y-6 rounded-3xl border border-white/10 bg-[#1A1917] p-6 sm:p-7 lg:col-span-7">
            <div>
              <span className="block text-sm font-semibold text-[#F5F1EA]">
                1. Property Type
              </span>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ESTIMATOR_SPACES.map((space) => {
                  const active = space.id === spaceId;
                  return (
                    <button
                      key={space.id}
                      type="button"
                      onClick={() => setSpaceId(space.id)}
                      className={`rounded-2xl border px-3 py-3 text-center text-xs font-semibold transition-all ${
                        active
                          ? "border-[#C8A26A] bg-[#C8A26A] text-[#111110]"
                          : "border-white/12 bg-[#111110] text-[#F5F1EA] hover:border-[#C8A26A]/50"
                      }`}
                    >
                      {space.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-white/10 pt-5">
              <span className="block text-sm font-semibold text-[#F5F1EA]">
                2. Finish &amp; Material Tier
              </span>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {ESTIMATOR_TIERS.map((tier) => {
                  const active = tier.id === tierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      className={`rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-[#C8A26A] bg-[#C8A26A]/15 text-[#F5F1EA]"
                          : "border-white/12 bg-[#111110] text-[#A6A198] hover:border-white/30"
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#F5F1EA]">
                        {tier.label}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#A6A198]">
                        {tier.sub}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-white/10 pt-5">
              <span className="block text-sm font-semibold text-[#F5F1EA]">
                3. Scope of Work (Tap to include)
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {ESTIMATOR_SCOPES.map((scope) => {
                  const active = selectedScopes.includes(scope.id);
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => toggleScope(scope.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#F5F1EA] bg-[#F5F1EA] text-[#111110]"
                          : "border-white/12 bg-[#111110] text-[#A6A198] hover:border-white/35"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      {scope.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Quote Summary */}
          <div className="rounded-3xl border border-[#C8A26A]/40 bg-gradient-to-b from-[#231F18] to-[#171513] p-6 shadow-2xl sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A26A]/15 px-3 py-1 text-xs font-semibold text-[#C8A26A]">
                <Sparkles className="h-3.5 w-3.5" />
                Live Estimate
              </span>
              <span className="text-xs text-[#A6A198]">{activeSpace.weeks}</span>
            </div>

            <p className="mt-5 text-xs uppercase tracking-[0.16em] text-[#A6A198]">
              Estimated Turnkey Budget
            </p>
            <p className="mt-1 font-display text-5xl font-semibold text-[#C8A26A]">
              ₹{estimate.low}L – ₹{estimate.high}L
            </p>

            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm">
              <div className="flex justify-between text-[#A6A198]">
                <span>Space</span>
                <span className="font-semibold text-[#F5F1EA]">{activeSpace.label}</span>
              </div>
              <div className="flex justify-between text-[#A6A198]">
                <span>Finish Tier</span>
                <span className="font-semibold text-[#F5F1EA]">{activeTier.label}</span>
              </div>
              <div className="flex justify-between text-[#A6A198]">
                <span>Selected Scope</span>
                <span className="font-semibold text-[#F5F1EA]">
                  {selectedScopes.length} areas
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSendEstimate}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Get Exact Quote on WhatsApp</span>
            </button>

            <p className="mt-3 text-center text-[11px] text-[#A6A198]">
              Includes free 3D layout discussion • Direct to {STUDIO_CONFIG.displayPhone}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
