import { useState } from "react";
import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  QUICK_QUERIES,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
} from "../data/studioData";

const PROPERTY_TYPES = ["2 BHK", "3 BHK", "4 BHK / Villa", "Office / Commercial"];
const POSSESSION_OPTIONS = ["Ready to Move", "Within 3 Months", "6+ Months", "Renovation"];
const VISIT_MODES = ["Free Site Visit", "Studio Meeting", "WhatsApp Video Call"];

export default function ConsultationSection() {
  const [propertyType, setPropertyType] = useState("3 BHK");
  const [possession, setPossession] = useState("Ready to Move");
  const [visitMode, setVisitMode] = useState("Free Site Visit");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  const handleBookVisit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name to book your consultation.");
      return;
    }
    setError("");

    const lines = [
      `Hello *${STUDIO_CONFIG.name}*! I would like to book an interior consultation.`,
      "",
      `*Name:* ${name.trim()}`,
      city.trim() ? `*City / Area:* ${city.trim()}` : null,
      `*Property:* ${propertyType}`,
      `*Possession:* ${possession}`,
      `*Preferred Mode:* ${visitMode}`,
      "",
      `Please confirm a convenient time slot. Thank you!`,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="consultation" className="border-t border-white/8 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Zero-Friction WhatsApp Site Visit Form */}
          <form
            onSubmit={handleBookVisit}
            noValidate
            className="space-y-5 rounded-3xl border border-white/12 bg-[#1A1917] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A26A]">
                Free Design Consultation
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#F5F1EA] sm:text-4xl">
                Book a Site Visit on WhatsApp
              </h2>
              <p className="mt-1.5 text-sm text-[#A6A198]">
                Just tap your property details and enter your name — connects directly to {STUDIO_CONFIG.rawPhone}.
              </p>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#A6A198]">
                Property Type
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {PROPERTY_TYPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPropertyType(item)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      propertyType === item
                        ? "border-[#C8A26A] bg-[#C8A26A] text-[#111110]"
                        : "border-white/12 bg-[#111110] text-[#D6D3D1] hover:border-white/35"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#A6A198]">
                Possession / Stage
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {POSSESSION_OPTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPossession(item)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      possession === item
                        ? "border-[#F5F1EA] bg-[#F5F1EA] text-[#111110]"
                        : "border-white/12 bg-[#111110] text-[#D6D3D1] hover:border-white/35"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#A6A198]">
                Consultation Mode
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {VISIT_MODES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setVisitMode(item)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      visitMode === item
                        ? "border-[#C8A26A] bg-[#C8A26A]/15 text-[#C8A26A]"
                        : "border-white/12 bg-[#111110] text-[#D6D3D1] hover:border-white/35"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="consult-name"
                  className="mb-1 block text-xs font-medium text-[#A6A198]"
                >
                  Your Name *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="e.g. Rohan / Aditi"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  className="w-full rounded-xl border border-white/15 bg-[#111110] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder:text-[#A6A198]/60 focus:border-[#C8A26A] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="consult-city"
                  className="mb-1 block text-xs font-medium text-[#A6A198]"
                >
                  City / Locality (Optional)
                </label>
                <input
                  id="consult-city"
                  type="text"
                  placeholder="e.g. Baner, Pune"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#111110] px-3.5 py-2.5 text-sm text-[#F5F1EA] placeholder:text-[#A6A198]/60 focus:border-[#C8A26A] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book Consultation on WhatsApp</span>
            </button>
          </form>

          {/* Right: Direct Studio Desk + 1-Tap Queries */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`tel:+${STUDIO_CONFIG.whatsappNumber}`}
              className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#1A1917] p-4 transition-colors hover:border-[#C8A26A]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C8A26A] text-[#111110]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[#A6A198]">Direct Studio Desk</p>
                <p className="text-sm font-semibold text-[#F5F1EA]">
                  {STUDIO_CONFIG.displayPhone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#1A1917] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/8 text-[#C8A26A]">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[#A6A198]">Studio Hours</p>
                <p className="text-sm font-semibold text-[#F5F1EA]">
                  {STUDIO_CONFIG.timings}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#1A1917] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/8 text-[#C8A26A]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[#A6A198]">Design Studio (Demo)</p>
                <p className="text-sm font-semibold text-[#F5F1EA]">
                  {STUDIO_CONFIG.address}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#1A1917] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C8A26A]">
                1-Tap Quick WhatsApp Queries
              </p>
              <div className="mt-3 space-y-2">
                {QUICK_QUERIES.map((query) => (
                  <a
                    key={query}
                    href={buildWhatsAppUrl(query)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#111110] px-3.5 py-2.5 text-xs font-medium text-[#F5F1EA] transition-colors hover:border-emerald-500/60 hover:bg-emerald-500/10"
                  >
                    <span>{query}</span>
                    <Send className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
