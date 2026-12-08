"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Github,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  PROJECT_CATEGORIES,
  ProjectCategory,
} from "@/data/projects";

export function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const flagshipProjects = useMemo(
    () => FEATURED_PROJECTS.filter((p) => p.flagship),
    []
  );

  const galleryProjects = useMemo(() => {
    if (activeCategory === "All") {
      return FEATURED_PROJECTS.filter((p) => !p.flagship);
    }
    return FEATURED_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Lightbox cycles across all 14 featured projects in specimen order
  const selectedIndex = useMemo(() => {
    if (!selectedId) return null;
    const idx = FEATURED_PROJECTS.findIndex((p) => p.id === selectedId);
    return idx >= 0 ? idx : null;
  }, [selectedId]);

  const selectedProject: FeaturedProject | null =
    selectedIndex !== null ? FEATURED_PROJECTS[selectedIndex] : null;

  const closeLightbox = useCallback(() => setSelectedId(null), []);

  const showPrev = useCallback(() => {
    setSelectedId((prev) => {
      if (!prev) return null;
      const idx = FEATURED_PROJECTS.findIndex((p) => p.id === prev);
      const nextIdx =
        (idx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
      return FEATURED_PROJECTS[nextIdx].id;
    });
  }, []);

  const showNext = useCallback(() => {
    setSelectedId((prev) => {
      if (!prev) return null;
      const idx = FEATURED_PROJECTS.findIndex((p) => p.id === prev);
      const nextIdx = (idx + 1) % FEATURED_PROJECTS.length;
      return FEATURED_PROJECTS[nextIdx].id;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX === "number") {
      const delta = endX - touchStartX.current;
      if (delta > 48) showPrev();
      else if (delta < -48) showNext();
    }
    touchStartX.current = null;
  };

  const getCategoryCount = (cat: ProjectCategory) =>
    cat === "All"
      ? FEATURED_PROJECTS.filter((p) => !p.flagship).length
      : FEATURED_PROJECTS.filter((p) => p.category === cat).length;

  return (
    <>
      {/* Chapter I: Flagship Platforms */}
      <section id="work" className="scroll-mt-16 archival-rule py-12 sm:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-xs text-accent tabular-nums mb-2">
              I — Flagship plates
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-foreground">
              Production web &amp; desktop engineering
            </h2>
          </div>
          <p className="text-sm text-secondary max-w-md">
            Live client portals, hardened server infrastructure, and native desktop software
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {flagshipProjects.map((project, idx) => {
            const mediaFirstOnDesktop = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 py-8 sm:py-12 items-center"
              >
                {/* Museum-plate screenshot frame (7 cols) */}
                <div
                  className={`lg:col-span-7 min-w-0 ${
                    mediaFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    aria-label={`Inspect Plate ${project.number}: ${project.title}`}
                    className="shot-trigger group relative block w-full overflow-hidden rounded-[6px] border border-border-strong bg-surface p-2 text-left transition-colors duration-150 hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-raised">
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        loading={idx < 2 ? "eager" : "lazy"}
                        className="shot-zoom h-full w-full object-cover object-top"
                      />
                    </div>
                    <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-[4px] border border-white/20 bg-black/75 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                      <Expand strokeWidth={1.5} className="h-3.5 w-3.5" />
                      <span>Inspect</span>
                    </span>
                  </button>
                </div>

                {/* Editorial spec column (5 cols) */}
                <div
                  className={`lg:col-span-5 min-w-0 space-y-4 sm:space-y-5 ${
                    mediaFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted-foreground tabular-nums">
                    <span>
                      Plate {project.number} · {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl sm:text-[28px] font-normal tracking-[-0.015em] leading-[1.15] text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm text-secondary">{project.subtitle}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-secondary">
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="space-y-1.5 border-t border-border pt-4 text-xs text-secondary">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-border bg-raised/70 px-2 py-0.5 font-mono text-xs text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
                      >
                        <span>{project.domain || "Visit site"}</span>
                        <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-normal text-secondary transition-colors duration-150 hover:text-foreground"
                      >
                        <Github strokeWidth={1.5} className="h-4 w-4" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Chapter II: Curated Screenshot Index */}
      <section className="py-12 sm:py-20">
        <div className="flex flex-col gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-accent tabular-nums mb-2">
                II — Selected index
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-foreground">
                Tools, security systems &amp; institutional portals
              </h2>
            </div>
            <p className="text-sm text-secondary">
              Select any plate to inspect full-size
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 pb-1 sm:pb-0"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = getCategoryCount(category);

              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 inline-flex h-10 sm:h-9 items-center gap-2 rounded-[4px] border px-3.5 text-xs font-medium transition-colors duration-150 active:scale-[0.97] ${
                    isActive
                      ? "border-foreground bg-foreground text-background"
                      : "border-border-strong bg-surface text-secondary hover:bg-raised hover:text-foreground"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? "opacity-75" : "text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {galleryProjects.map((project) => (
            <article
              key={project.id}
              className="min-w-0 flex flex-col rounded-[6px] border border-border-strong bg-surface p-3 transition-colors duration-150 hover:border-foreground/35"
            >
              <button
                type="button"
                onClick={() => setSelectedId(project.id)}
                aria-label={`Inspect Plate ${project.number}: ${project.title}`}
                className="shot-trigger group relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-raised text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="shot-zoom h-full w-full object-cover object-top"
                />
                <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-[4px] border border-white/20 bg-black/75 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Expand strokeWidth={1.5} className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col pt-4 px-1 pb-1">
                <div className="flex items-center justify-between gap-2 mb-1.5 font-mono text-xs text-muted-foreground tabular-nums">
                  <span>
                    Plate {project.number} · {project.category}
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="font-serif text-xl font-normal tracking-[-0.01em] text-foreground">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-2.5">
                  {project.subtitle}
                </p>

                <p className="text-sm leading-relaxed text-secondary line-clamp-3 mb-4">
                  {project.description}
                </p>

                <div className="mt-auto space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-border bg-raised/70 px-2 py-0.5 font-mono text-xs text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border pt-2">
                    {project.liveUrl || project.githubUrl ? (
                      <div className="flex flex-wrap items-center gap-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
                          >
                            <span>Live site</span>
                            <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-normal text-secondary transition-colors duration-150 hover:text-foreground"
                          >
                            <Github strokeWidth={1.5} className="h-4 w-4" />
                            <span>Source</span>
                          </a>
                        )}
                      </div>
                    ) : (
                      <span className="inline-flex min-h-[40px] items-center text-xs text-muted-foreground">
                        {project.badge || "Internal deployment"}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedId(project.id)}
                      className="inline-flex min-h-[40px] items-center px-1 text-xs font-medium text-secondary transition-colors duration-150 hover:text-foreground"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProject && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="modal-enter relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[6px] border border-border-strong bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start sm:items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
              <div className="min-w-0 space-y-0.5">
                <p className="font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                  Plate {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(FEATURED_PROJECTS.length).padStart(2, "0")} ·{" "}
                  {selectedProject.category}
                </p>
                <h3 className="font-serif text-lg font-normal leading-snug text-foreground">
                  {selectedProject.title}
                </h3>
                <p className="hidden sm:block truncate text-xs text-secondary">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous project"
                  className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-border-strong text-secondary transition-colors duration-150 hover:bg-raised hover:text-foreground active:scale-[0.97]"
                >
                  <ChevronLeft strokeWidth={1.5} className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next project"
                  className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-border-strong text-secondary transition-colors duration-150 hover:bg-raised hover:text-foreground active:scale-[0.97]"
                >
                  <ChevronRight strokeWidth={1.5} className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close preview"
                  className="inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-[4px] border border-border-strong text-secondary transition-colors duration-150 hover:bg-raised hover:text-foreground active:scale-[0.97]"
                >
                  <X strokeWidth={1.5} className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Screenshot Stage */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="flex-1 overflow-auto bg-raised p-3 sm:p-6 flex items-center justify-center touch-pan-y"
            >
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} full screenshot`}
                className="max-h-[48vh] sm:max-h-[60vh] w-auto rounded-[2px] object-contain shadow-md"
              />
            </div>

            {/* Description & Desktop Actions */}
            <div className="flex flex-col gap-3 border-t border-border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm text-secondary leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="hidden sm:flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <kbd className="rounded-[3px] border border-border-strong bg-raised px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                      ←
                    </kbd>
                    <kbd className="rounded-[3px] border border-border-strong bg-raised px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                      →
                    </kbd>
                    <span className="ml-1">Navigate</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="rounded-[3px] border border-border-strong bg-raised px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                      Esc
                    </kbd>
                    <span className="ml-1">Close</span>
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex shrink-0 flex-wrap items-center gap-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-[4px] bg-foreground px-4 text-xs font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.97]"
                  >
                    <span>Visit site</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-border-strong bg-raised px-4 text-xs font-medium text-foreground transition-colors duration-150 hover:bg-surface active:scale-[0.97]"
                  >
                    <Github strokeWidth={1.5} className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            {/* Mobile Thumb Navigation + Action Bar */}
            <div className="flex sm:hidden items-center justify-between gap-2 border-t border-border bg-background px-4 py-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous project"
                  className="inline-flex h-10 items-center gap-1 rounded-[4px] border border-border-strong bg-surface px-3 text-xs font-medium text-foreground active:scale-[0.97]"
                >
                  <ChevronLeft strokeWidth={1.5} className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next project"
                  className="inline-flex h-10 items-center gap-1 rounded-[4px] border border-border-strong bg-surface px-3 text-xs font-medium text-foreground active:scale-[0.97]"
                >
                  <span>Next</span>
                  <ChevronRight strokeWidth={1.5} className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Source on GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-border-strong bg-surface text-foreground active:scale-[0.97]"
                  >
                    <Github strokeWidth={1.5} className="h-4 w-4" />
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1 rounded-[4px] bg-foreground px-3.5 text-xs font-medium text-background active:scale-[0.97]"
                  >
                    <span>Visit</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
