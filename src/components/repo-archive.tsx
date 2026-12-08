"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, GitBranch, Github, Search } from "lucide-react";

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

const LANGUAGE_DOTS: Record<string, string> = {
  TypeScript: "bg-blue-500",
  JavaScript: "bg-amber-400",
  Python: "bg-emerald-500",
  Dart: "bg-cyan-500",
  Go: "bg-sky-500",
  PowerShell: "bg-indigo-500",
  HTML: "bg-orange-500",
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
        .filter((r) => !r.private && r.name.toLowerCase() !== "zihaaaad")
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
    expanded || isFiltering ? filtered : filtered.slice(0, 9);

  return (
    <section
      id="repositories"
      className="scroll-mt-20 py-16 sm:py-20 border-t border-border"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Open Source
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            GitHub Repositories
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
            Public codebases synced from GitHub ({publicRepos.length} repositories).
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter repositories..."
            aria-label="Filter repositories"
            className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-accent/40"
          />
        </div>
      </div>

      {/* Language Pills */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {languages.map((lang) => {
          const active = language === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => setLanguage(lang)}
              className={`h-8 rounded-md border px-2.5 text-xs font-medium transition-colors duration-150 ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>

      {visibleRepos.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-sm text-muted-foreground">
          No repositories match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleRepos.map((repo) => (
            <div
              key={repo.id}
              className="min-w-0 flex flex-col justify-between rounded-xl border border-border bg-surface p-4 transition-colors duration-150 hover:border-foreground/25"
            >
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3 mb-2 min-w-0">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center gap-1.5 font-mono text-sm font-semibold text-foreground hover:text-accent transition-colors duration-150 min-w-0"
                  >
                    <GitBranch className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate">{repo.name}</span>
                  </a>

                  <div className="flex items-center gap-1 shrink-0">
                    {repo.homepage && repo.homepage.startsWith("http") && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live site for ${repo.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repository for ${repo.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2 mb-4">
                  {repo.description || "Public repository on GitHub."}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/70 text-[11px] font-mono text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      repo.language
                        ? LANGUAGE_DOTS[repo.language] || "bg-zinc-400"
                        : "bg-zinc-400"
                    }`}
                  />
                  {repo.language || "Docs / Config"}
                </span>

                <span className="tabular-nums">
                  {new Date(repo.updated_at).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isFiltering && filtered.length > 9 && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex h-10 items-center rounded-lg border border-border bg-surface px-5 text-xs font-semibold text-foreground transition-colors duration-150 hover:bg-muted active:scale-[0.98]"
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
