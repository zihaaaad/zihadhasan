"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Github, Search } from "lucide-react";

export interface GitHubRepoItem {
  id: string | number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics?: string[];
  private: boolean;
}

const EXCLUDED_REPOS = new Set(["zihaaaad", "zihadhasan", "about"]);

const LANGUAGE_DOTS: Record<string, string> = {
  TypeScript: "bg-sky-700 dark:bg-sky-400",
  JavaScript: "bg-amber-700 dark:bg-amber-400",
  Python: "bg-emerald-700 dark:bg-emerald-400",
  Dart: "bg-cyan-700 dark:bg-cyan-400",
  Go: "bg-teal-700 dark:bg-teal-400",
  PowerShell: "bg-stone-600 dark:bg-stone-400",
  HTML: "bg-orange-700 dark:bg-orange-400",
};

interface RepoArchiveProps {
  repos: GitHubRepoItem[];
}

export function RepoArchive({ repos }: RepoArchiveProps) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const publicRepos = useMemo(
    () =>
      repos
        .filter((r) => !r.private && !EXCLUDED_REPOS.has(r.name.toLowerCase()))
        .sort(
          (a, b) =>
            new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        ),
    [repos]
  );

  const languages = useMemo(() => {
    const langs = Array.from(
      new Set(publicRepos.map((r) => r.language).filter(Boolean) as string[])
    );
    return ["All", ...langs];
  }, [publicRepos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publicRepos.filter((repo) => {
      const matchesLang = language === "All" || repo.language === language;
      const matchesQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description && repo.description.toLowerCase().includes(q));
      return matchesLang && matchesQuery;
    });
  }, [publicRepos, query, language]);

  const isFiltering = query.trim().length > 0 || language !== "All";
  const visibleRepos =
    expanded || isFiltering ? filtered : filtered.slice(0, 8);

  return (
    <section
      id="open-source"
      className="scroll-mt-16 archival-rule py-12 sm:py-20"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-6 sm:mb-8">
        <div>
          <p className="font-mono text-xs text-accent tabular-nums mb-2">
            III — Open source
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-foreground">
            GitHub repositories
          </h2>
          <p className="text-sm text-secondary mt-1.5 tabular-nums">
            {publicRepos.length} original public repositories synced from GitHub
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            strokeWidth={1.5}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            aria-label="Search repositories"
            className="h-10 w-full rounded-[4px] border border-border-strong bg-surface pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </div>
      </div>

      {/* Horizontal scrollable rail on phones, wrapping row on desktop */}
      <div className="flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 pb-1 sm:pb-0 mb-6">
        {languages.map((lang) => {
          const active = language === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className={`shrink-0 h-10 sm:h-8 rounded-[4px] border px-3 sm:px-2.5 text-xs font-medium transition-colors duration-150 active:scale-[0.97] ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border-strong bg-surface text-secondary hover:bg-raised hover:text-foreground"
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>

      {/* Hairline-ruled editorial catalogue */}
      {visibleRepos.length === 0 ? (
        <div className="border-y border-border py-10 text-center text-sm text-muted-foreground">
          No repositories match the current filter
        </div>
      ) : (
        <div className="border-y border-border-strong divide-y divide-border">
          {visibleRepos.map((repo) => (
            <div
              key={repo.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center py-3.5 transition-colors duration-150 hover:bg-raised/60 px-2 -mx-2 rounded-[4px]"
            >
              {/* Name (4 cols) */}
              <div className="md:col-span-4 min-w-0">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full min-h-[32px] items-center gap-2 font-mono text-sm font-medium text-foreground transition-colors duration-150 hover:text-accent"
                >
                  <span className="truncate">{repo.name}</span>
                </a>
              </div>

              {/* Description (5 cols) */}
              <div className="md:col-span-5 min-w-0">
                <p className="text-xs leading-relaxed text-secondary line-clamp-2 md:line-clamp-none md:truncate">
                  {repo.description || "Public repository on GitHub"}
                </p>
              </div>

              {/* Language + Date + Links (3 cols) */}
              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 sm:gap-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      repo.language
                        ? LANGUAGE_DOTS[repo.language] || "bg-stone-500"
                        : "bg-stone-500"
                    }`}
                  />
                  <span>{repo.language || "Docs"}</span>
                </span>

                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {new Date(repo.updated_at).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>

                <div className="flex items-center gap-1">
                  {repo.homepage && repo.homepage.startsWith("http") && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live site for ${repo.name}`}
                      className="inline-flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-[4px] text-secondary transition-colors duration-150 hover:bg-surface hover:text-foreground"
                    >
                      <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${repo.name}`}
                    className="inline-flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-[4px] text-secondary transition-colors duration-150 hover:bg-surface hover:text-foreground"
                  >
                    <Github strokeWidth={1.5} className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isFiltering && filtered.length > 8 && (
        <div className="mt-6 flex justify-start">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex h-10 sm:h-9 items-center rounded-[4px] border border-border-strong bg-surface px-4 text-xs font-medium text-foreground transition-colors duration-150 hover:bg-raised active:scale-[0.97]"
          >
            {expanded
              ? "Show fewer repositories"
              : `Show all ${filtered.length} repositories`}
          </button>
        </div>
      )}
    </section>
  );
}
