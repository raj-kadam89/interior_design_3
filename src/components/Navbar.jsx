import { useState } from "react";
import { Calculator, Compass, Menu, Phone, X } from "lucide-react";
import { STUDIO_CONFIG } from "../data/studioData";

const NAV_LINKS = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#estimator", label: "Cost Estimator" },
  { href: "#transformation", label: "Before / After" },
  { href: "#process", label: "Process" },
  { href: "#consultation", label: "Book Visit" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111110]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A26A]/50 bg-[#1A1917] text-[#C8A26A] transition-transform group-hover:scale-105">
            <Compass className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-2xl font-semibold tracking-wide text-[#F5F1EA]">
              {STUDIO_CONFIG.name}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8A26A]">
              Interior Architecture
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A6A198] transition-colors hover:text-[#F5F1EA]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:+${STUDIO_CONFIG.whatsappNumber}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-2 text-sm font-medium text-[#F5F1EA] transition-colors hover:border-[#C8A26A]/60"
          >
            <Phone className="h-4 w-4 text-[#C8A26A]" />
            <span>{STUDIO_CONFIG.rawPhone}</span>
          </a>
          <a
            href="#estimator"
            className="inline-flex items-center gap-2 rounded-full bg-[#C8A26A] px-5 py-2.5 text-sm font-semibold text-[#111110] transition-colors hover:bg-[#d8b784]"
          >
            <Calculator className="h-4 w-4" />
            <span>Get Estimate</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F5F1EA] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#1A1917] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F5F1EA] hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <a
                href={`tel:+${STUDIO_CONFIG.whatsappNumber}`}
                className="flex items-center justify-center gap-1.5 rounded-full border border-white/15 py-2.5 text-sm font-medium text-[#F5F1EA]"
              >
                <Phone className="h-4 w-4 text-[#C8A26A]" />
                Call Studio
              </a>
              <a
                href="#estimator"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#C8A26A] py-2.5 text-sm font-semibold text-[#111110]"
              >
                Estimate Cost
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
