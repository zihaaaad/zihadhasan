import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Header } from "@/components/header";
import { ProjectShowcase } from "@/components/project-showcase";
import { RepoArchive, GitHubRepoItem } from "@/components/repo-archive";
import { CopyEmailButton } from "@/components/copy-email-button";
import { EXPERIENCE, PROFILE, SKILL_GROUPS } from "@/data/projects";
import githubReposData from "@/data/github-repos.json";

export default function HomePage() {
  const repos = githubReposData as unknown as GitHubRepoItem[];

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8 space-y-6">
              <p className="font-mono text-xs text-muted-foreground">
                {PROFILE.context}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-medium tracking-[-0.03em] leading-[1.04] text-foreground">
                {PROFILE.name}
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-secondary">
                {PROFILE.bio}
              </p>

              {/* Strictly one primary action + one secondary action */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#work"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.97]"
                >
                  <span>View work</span>
                  <ArrowDown strokeWidth={1.5} className="h-4 w-4" />
                </a>

                <CopyEmailButton email={PROFILE.email} />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1 text-sm text-secondary">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground"
                >
                  <Mail strokeWidth={1.5} className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground"
                >
                  <Github strokeWidth={1.5} className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground"
                >
                  <Linkedin strokeWidth={1.5} className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              {/* Nested radius: outer rounded-2xl (16px) - p-2 (8px) = inner rounded-lg (8px) */}
              <div className="w-56 sm:w-64 lg:w-full max-w-[272px] rounded-2xl border border-border bg-surface p-2">
                <div className="aspect-[4/5] overflow-hidden rounded-lg bg-raised">
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Flagship Work & Additional Projects */}
        <ProjectShowcase />

        {/* GitHub Repositories */}
        <RepoArchive repos={repos} />

        {/* Experience & Technical Stack (Open hairline layout) */}
        <section
          id="background"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-border"
        >
          <p className="font-mono text-xs text-accent tabular-nums mb-2">
            04 — Background
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground mb-10">
            Experience &amp; technical stack
          </h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Experience column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="divide-y divide-border border-y border-border">
                {EXPERIENCE.map((item) => (
                  <div key={item.role} className="py-5 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-medium text-foreground">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-accent">
                      {item.organization}
                    </p>
                    <p className="text-sm leading-relaxed text-secondary pt-1">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-sm text-secondary">{PROFILE.authorNote}</p>
            </div>

            {/* Stack column */}
            <div className="lg:col-span-6">
              <div className="divide-y divide-border border-y border-border">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.label}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <h3 className="sm:col-span-4 text-xs font-medium text-muted-foreground">
                      {group.label}
                    </h3>
                    <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Footer */}
        <section
          id="contact"
          className="scroll-mt-20 py-14 sm:py-16 border-t border-border"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
                Get in touch
              </h2>
              <p className="text-sm text-secondary max-w-lg">
                For engineering roles, technical consulting, or architecture inquiries, email{" "}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-foreground underline underline-offset-4 transition-colors duration-150 hover:text-accent"
                >
                  {PROFILE.email}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 text-xs font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.97]"
              >
                <Mail strokeWidth={1.5} className="h-4 w-4" />
                <span>Send email</span>
              </a>
              <CopyEmailButton email={PROFILE.email} variant="inline" />
            </div>
          </div>

          <footer className="mt-12 border-t border-border pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
            <p className="tabular-nums">
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-foreground"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition-colors duration-150 hover:text-foreground"
              >
                Email
              </a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
