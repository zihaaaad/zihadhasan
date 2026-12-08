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
        <section className="py-10 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8 space-y-5 sm:space-y-6">
              {/* Compact mobile identity header pairs square portrait next to name */}
              <div className="flex items-center gap-4 lg:block lg:space-y-4">
                <div className="lg:hidden h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-[5px] border border-border-strong bg-surface p-1">
                  <div className="h-full w-full overflow-hidden rounded-[2px] bg-raised">
                    <img
                      src={PROFILE.portrait}
                      alt={PROFILE.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="min-w-0 space-y-1.5 sm:space-y-2 lg:space-y-4">
                  <p className="font-mono text-xs text-muted-foreground leading-snug">
                    {PROFILE.context}
                  </p>
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-normal tracking-[-0.025em] leading-[1.03] text-foreground">
                    {PROFILE.name}
                  </h1>
                </div>
              </div>

              <p className="max-w-xl text-[15px] sm:text-lg leading-relaxed text-secondary">
                {PROFILE.bio}
              </p>

              {/* Strictly one primary action + one secondary action */}
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 pt-1">
                <a
                  href="#work"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-foreground px-4 sm:px-5 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.97]"
                >
                  <span>View work</span>
                  <ArrowDown strokeWidth={1.5} className="h-4 w-4" />
                </a>

                <CopyEmailButton email={PROFILE.email} className="w-full sm:w-auto" />
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-secondary">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 transition-colors duration-150 hover:text-accent"
                >
                  <Mail strokeWidth={1.5} className="h-4 w-4 shrink-0" />
                  <span className="sm:hidden">Email</span>
                  <span className="hidden sm:inline">{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 transition-colors duration-150 hover:text-accent"
                >
                  <Github strokeWidth={1.5} className="h-4 w-4 shrink-0" />
                  <span>GitHub</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 transition-colors duration-150 hover:text-accent"
                >
                  <Linkedin strokeWidth={1.5} className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Desktop archival matte portrait */}
            <div className="hidden lg:flex lg:col-span-4 justify-end">
              <div className="w-full max-w-[272px] rounded-[6px] border border-border-strong bg-surface p-2.5">
                <div className="aspect-[4/5] overflow-hidden rounded-[2px] bg-raised">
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

        {/* Chapter I & II: Flagship Plates & Selected Index */}
        <ProjectShowcase />

        {/* Chapter III: GitHub Repositories */}
        <RepoArchive repos={repos} />

        {/* Chapter IV: Experience & Technical Stack */}
        <section
          id="background"
          className="scroll-mt-16 archival-rule py-12 sm:py-20"
        >
          <p className="font-mono text-xs text-accent tabular-nums mb-2">
            IV — Background
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-foreground mb-8 sm:mb-10">
            Experience &amp; technical stack
          </h2>

          <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12">
            {/* Experience column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="divide-y divide-border border-y border-border-strong">
                {EXPERIENCE.map((item) => (
                  <div key={item.role} className="py-5 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg font-medium text-foreground">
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
              <div className="divide-y divide-border border-y border-border-strong">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.label}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-4 items-baseline"
                  >
                    <h3 className="sm:col-span-4 text-xs font-medium text-muted-foreground">
                      {group.label}
                    </h3>
                    <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-[4px] border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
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

        {/* Contact & Colophon */}
        <section
          id="contact"
          className="scroll-mt-16 archival-rule py-12 sm:py-16"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-foreground">
                Get in touch
              </h2>
              <p className="text-sm text-secondary max-w-lg">
                For engineering roles, technical consulting, or architecture inquiries, email{" "}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-foreground underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent break-all sm:break-normal"
                >
                  {PROFILE.email}
                </a>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 shrink-0">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex h-11 sm:h-10 items-center justify-center gap-2 rounded-[4px] bg-foreground px-4 text-xs font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.97]"
              >
                <Mail strokeWidth={1.5} className="h-4 w-4" />
                <span>Send email</span>
              </a>
              <CopyEmailButton email={PROFILE.email} variant="inline" className="w-full sm:w-auto" />
            </div>
          </div>

          <footer className="mt-10 sm:mt-12 border-t border-border pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
            <p className="tabular-nums">
              © {new Date().getFullYear()} {PROFILE.name} — Archival Edition
            </p>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center transition-colors duration-150 hover:text-foreground"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center transition-colors duration-150 hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[40px] items-center transition-colors duration-150 hover:text-foreground"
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
