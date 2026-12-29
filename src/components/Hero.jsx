import { ArrowRight, Calculator, ShieldCheck, Sparkles, Star } from "lucide-react";
import { STUDIO_CONFIG } from "../data/studioData";

const STATS = [
  { value: STUDIO_CONFIG.projectsDelivered, label: "Turnkey Homes Delivered" },
  { value: STUDIO_CONFIG.warranty, label: "Modular Warranty" },
  { value: "45 Days", label: "Precision Installation" },
  { value: `${STUDIO_CONFIG.rating}★`, label: "Client Satisfaction" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C8A26A]/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A26A]/35 bg-[#C8A26A]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A26A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{STUDIO_CONFIG.cities}</span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-[#F5F1EA] sm:text-5xl lg:text-[3.7rem]">
              Architectural Spaces{" "}
              <span className="italic font-medium text-[#C8A26A]">Crafted</span>{" "}
              for Calm Living.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A6A198] sm:text-lg">
              End-to-end luxury interior design and turnkey execution for homes, villas, and studios. Calculate your estimated budget in 15 seconds and book a free site consultation on WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8A26A] px-6 py-3.5 text-sm font-semibold text-[#111110] shadow-lg shadow-[#C8A26A]/15 transition-colors hover:bg-[#d8b784]"
              >
                <Calculator className="h-4 w-4" />
                <span>Calculate Interior Cost</span>
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#F5F1EA] transition-colors hover:border-[#C8A26A]/60 hover:bg-white/10"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="h-4 w-4 text-[#C8A26A]" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6 text-xs text-[#A6A198]">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#C8A26A] text-[#C8A26A]" />
                <strong className="text-[#F5F1EA]">Fixed-Price Quote</strong> • Zero hidden costs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#C8A26A]" />
                On-Time Handover Guarantee
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#1A1917] shadow-2xl shadow-black/60">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
                alt="Forma Atelier luxury warm modern living room interior"
                className="aspect-[16/11] w-full object-cover brightness-95"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111110]/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#111110]/85 px-4 py-3.5 backdrop-blur-md">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8A26A]">
                    Free First Consultation
                  </p>
                  <p className="text-sm font-medium text-[#F5F1EA]">
                    3D Layout + Material Samples at Site
                  </p>
                </div>
                <a
                  href="#consultation"
                  className="shrink-0 rounded-full bg-[#C8A26A] px-4 py-2 text-xs font-semibold text-[#111110] hover:bg-[#d8b784]"
                >
                  Book Visit
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 lg:grid-cols-4 lg:gap-4">
          {STATS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/8 bg-[#1A1917] px-5 py-4"
            >
              <p className="font-display text-3xl font-semibold text-[#C8A26A]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-[#A6A198]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
