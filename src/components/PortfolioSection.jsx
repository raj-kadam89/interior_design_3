import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, MessageCircle, X } from "lucide-react";
import {
  PORTFOLIO_FILTERS,
  PROJECTS,
  buildWhatsAppUrl,
} from "../data/studioData";

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="portfolio"
      className="border-t border-white/8 bg-[#151412] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A26A]">
              Selected Works
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#F5F1EA] sm:text-4xl">
              Spaces Designed to Endure
            </h2>
          </div>

          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter interior projects"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#C8A26A] text-[#111110]"
                      : "border border-white/12 bg-[#1A1917] text-[#A6A198] hover:border-[#C8A26A]/50 hover:text-[#F5F1EA]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#1A1917] transition-all hover:border-[#C8A26A]/50"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="block w-full cursor-pointer text-left"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.location}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#111110]/80 px-3 py-1 text-[11px] font-semibold text-[#C8A26A] backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-semibold text-[#F5F1EA]">
                        {project.title}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#A6A198]">
                        <MapPin className="h-3.5 w-3.5 text-[#C8A26A]" />
                        {project.location} • {project.area}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#F5F1EA] transition-colors group-hover:border-[#C8A26A] group-hover:bg-[#C8A26A] group-hover:text-[#111110]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs text-[#A6A198]">
                    <span>{project.timeline}</span>
                    <span className="font-semibold text-[#C8A26A]">
                      {project.budgetTier}
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Rich Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pro-project-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-3xl border border-white/15 bg-[#1A1917] shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#111110]/85 text-[#F5F1EA] hover:bg-[#C8A26A] hover:text-[#111110]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="min-h-[260px] bg-[#111110]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A26A]">
                  {selectedProject.category} • {selectedProject.location}
                </p>
                <h3
                  id="pro-project-title"
                  className="mt-2 text-3xl font-semibold text-[#F5F1EA]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A198]">
                  {selectedProject.summary}
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#A6A198]">Area</dt>
                    <dd className="font-semibold text-[#F5F1EA]">{selectedProject.area}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#A6A198]">Timeline</dt>
                    <dd className="font-semibold text-[#F5F1EA]">{selectedProject.timeline}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#A6A198]">Budget Range</dt>
                    <dd className="font-semibold text-[#C8A26A]">{selectedProject.budgetTier}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#A6A198]">Material Palette</dt>
                    <dd className="text-right font-medium text-[#F5F1EA]">
                      {selectedProject.materials}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Forma Atelier, I loved "${selectedProject.title}" (${selectedProject.location}) and want a similar quote for my space.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-xs font-semibold text-white hover:bg-emerald-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  Request Similar Quote on WhatsApp
                </a>
                <a
                  href="#estimator"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 py-2.5 text-xs font-semibold text-[#F5F1EA] hover:border-[#C8A26A]"
                >
                  Estimate My Own Space Cost
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
