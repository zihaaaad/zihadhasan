"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Github,
  Lock,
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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  const selectedProject: FeaturedProject | null =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev - 1 + filteredProjects.length) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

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

  const getCategoryCount = (cat: ProjectCategory) =>
    cat === "All"
      ? FEATURED_PROJECTS.length
      : FEATURED_PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section id="projects" className="scroll-mt-20 py-16 sm:py-20 border-t border-border">
      <div className="flex flex-col gap-6 mb-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Selected Work
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Featured Projects &amp; Screenshots
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Production desktop apps, AI extensions, security tools, and internal platforms. Click any screenshot to inspect it full-size.
          </p>
        </div>

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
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
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 active:scale-[0.98] ${
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? "opacity-75" : "text-muted-foreground/70"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredProjects.map((project, index) => (
          <article
            key={project.id}
            className="min-w-0 group flex flex-col rounded-2xl border border-border bg-surface p-3 sm:p-4 transition-colors transition-shadow duration-200 hover:border-foreground/25 hover:shadow-sm"
          >
            {/* Screenshot Preview Frame (concentric inner radius: 16px outer - 12px/16px padding -> rounded-xl) */}
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Inspect screenshot for ${project.title}`}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src={project.image}
                alt={`${project.title} screenshot`}
                loading={index < 4 ? "eager" : "lazy"}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-black/15 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                <Expand className="h-3 w-3" />
                Preview
              </span>
            </button>

            {/* Card Body */}
            <div className="flex flex-1 flex-col pt-4 px-1 pb-1">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {project.category}
                </span>
                {project.badge && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                    <Lock className="h-2.5 w-2.5" />
                    {project.badge}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-muted-foreground mb-2.5">
                {project.subtitle}
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3 mb-4">
                {project.description}
              </p>

              <div className="mt-auto space-y-4">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                  {project.liveUrl || project.githubUrl ? (
                    <div className="flex flex-wrap items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors duration-150 hover:text-accent"
                        >
                          Live Site
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Source
                        </a>
                      )}
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      Private institutional deployment
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
                  >
                    Zoom
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Screenshot Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-base font-semibold text-foreground">
                    {selectedProject.title}
                  </h3>
                  <span className="hidden sm:inline-block rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {selectedProject.category}
                  </span>
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close preview"
                  className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Image */}
            <div className="flex-1 overflow-auto bg-muted/60 p-3 sm:p-6 flex items-center justify-center">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} full screenshot`}
                className="max-h-[60vh] w-auto rounded-lg object-contain shadow-md"
              />
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col gap-4 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm text-muted-foreground max-w-2xl">
                {selectedProject.description}
              </p>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-foreground px-4 text-xs font-semibold text-background transition-opacity duration-150 hover:opacity-90"
                  >
                    Live Site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-4 text-xs font-semibold text-foreground transition-colors duration-150 hover:bg-muted"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
