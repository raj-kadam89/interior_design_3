import { Compass, MessageCircle } from "lucide-react";
import { STUDIO_CONFIG, buildWhatsAppUrl } from "../data/studioData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <>
      <footer className="border-t border-white/10 bg-[#0B0B0A] text-[#F5F1EA]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A26A]/45 bg-[#1A1917] text-[#C8A26A]">
              <Compass className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold">
                {STUDIO_CONFIG.name}
              </p>
              <p className="text-xs text-[#A6A198]">
                {STUDIO_CONFIG.edition} • {STUDIO_CONFIG.displayPhone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#A6A198]">
            <a href="#portfolio" className="hover:text-[#F5F1EA]">
              Portfolio
            </a>
            <a href="#estimator" className="hover:text-[#F5F1EA]">
              Cost Estimator
            </a>
            <a href="#transformation" className="hover:text-[#F5F1EA]">
              Before / After
            </a>
            <a href="#process" className="hover:text-[#F5F1EA]">
              Process
            </a>
            <a href="#consultation" className="hover:text-[#F5F1EA]">
              Book Visit
            </a>
          </div>

          <p className="text-xs text-[#A6A198]/70">
            © {CURRENT_YEAR} {STUDIO_CONFIG.name}. Pro Demo.
          </p>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl(
          `Hi ${STUDIO_CONFIG.name}, I would like to discuss an interior design project.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Forma Atelier on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition-transform hover:scale-105 hover:bg-emerald-600"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
