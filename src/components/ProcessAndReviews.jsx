import { Star } from "lucide-react";
import { PROCESS_STEPS, REVIEWS } from "../data/studioData";

export default function ProcessAndReviews() {
  return (
    <>
      <section id="process" className="border-t border-white/8 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A26A]">
              How We Work
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#F5F1EA] sm:text-4xl">
              Transparent, Stress-Free 4-Step Execution
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-white/10 bg-[#1A1917] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-semibold text-[#C8A26A]">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-white/8 px-3 py-1 text-[11px] font-semibold text-[#A6A198]">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-base font-semibold text-[#F5F1EA]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A6A198]">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="reviews"
        className="border-t border-white/8 bg-[#151412] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A26A]">
              Homeowner Stories
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#F5F1EA] sm:text-4xl">
              Delivered on Time, Styled for Life
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1917] p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#C8A26A]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#D6D3D1]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-white/8 pt-4">
                  <p className="text-sm font-semibold text-[#F5F1EA]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#C8A26A]">{review.project}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
