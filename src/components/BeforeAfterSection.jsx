import { useState } from "react";
import { ArrowLeftRight, Sparkles } from "lucide-react";

export default function BeforeAfterSection() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section
      id="transformation"
      className="border-t border-white/8 bg-[#151412] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A26A]">
              Shell to Sanctuary
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#F5F1EA] sm:text-4xl">
              Drag to See a Bare-Shell Apartment Transform
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A6A198]">
              From raw builder handover to warm walnut millwork, concealed cove lighting, and bespoke stone finishes — executed cleanly in 12 weeks.
            </p>

            <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-[#1A1917] p-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#A6A198]">Project</span>
                <span className="font-semibold text-[#F5F1EA]">The Walnut Residence</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A6A198]">Area</span>
                <span className="font-semibold text-[#F5F1EA]">2,650 sq.ft • 4 BHK</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A6A198]">Execution Time</span>
                <span className="font-semibold text-[#C8A26A]">14 Weeks Turnkey</span>
              </div>
            </div>

            <a
              href="#consultation"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C8A26A] px-6 py-3 text-sm font-semibold text-[#111110] hover:bg-[#d8b784]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Transform My Space</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="relative select-none overflow-hidden rounded-3xl border border-white/15 bg-[#1A1917] shadow-2xl">
              {/* AFTER */}
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
                alt="Completed luxury living room interior after renovation"
                className="aspect-[16/10] w-full object-cover"
                draggable={false}
              />

              {/* BEFORE */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80"
                  alt="Bare architectural shell before interior execution"
                  className="aspect-[16/10] h-full w-full object-cover grayscale-[45%] brightness-90"
                  draggable={false}
                />
              </div>

              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                Before • Bare Shell
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#C8A26A] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#111110]">
                After • Turnkey
              </span>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#C8A26A] shadow-[0_0_12px_rgba(200,162,106,0.9)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#111110] bg-[#C8A26A] text-[#111110] shadow-lg">
                  <ArrowLeftRight className="h-4 w-4" />
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Drag to compare before and after interior transformation"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
            <p className="mt-3 text-center text-xs text-[#A6A198]">
              Slide left or right to compare Bare Shell vs Completed Turnkey
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
