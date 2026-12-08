import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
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
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                  {PROFILE.name}
                </h1>
                <p className="text-lg sm:text-xl font-medium text-muted-foreground">
                  {PROFILE.role}
                </p>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                {PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
                >
                  <span>View Projects</span>
                  <ArrowDown className="h-4 w-4" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted active:scale-[0.98]"
                >
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>Email Me</span>
                </a>

                <CopyEmailButton email={PROFILE.email} />
              </div>

              <div className="flex items-center gap-5 pt-2 text-sm text-muted-foreground">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                  <span>github.com/zihaaaad</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="w-56 sm:w-64 lg:w-full max-w-[280px] rounded-2xl border border-border bg-surface p-2.5 shadow-sm">
                <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted">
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

        {/* Projects Showcase */}
        <ProjectShowcase />

        {/* GitHub Repositories */}
        <RepoArchive repos={repos} />

        {/* Experience & Technical Stack */}
        <section
          id="about"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-border"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Experience */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Background
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  Experience &amp; Writing
                </h2>
              </div>

              <div className="space-y-6">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.role}
                    className="border-l-2 border-border pl-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-foreground">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-accent">
                      {item.organization}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-sm text-muted-foreground border-t border-border pt-4">
                {PROFILE.authorNote}
              </p>
            </div>

            {/* Technical Stack */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Capabilities
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  Core Stack
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl border border-border bg-surface p-4 space-y-3"
                  >
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      {group.label}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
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
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Contact
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Have a project or engineering role in mind?
              </h2>
              <p className="text-sm text-muted-foreground">
                Reach out directly via email at{" "}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-foreground underline underline-offset-4 hover:text-accent"
                >
                  {PROFILE.email}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
              <CopyEmailButton email={PROFILE.email} />
            </div>
          </div>

          <footer className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
            <p className="tabular-nums">
              © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js.
            </p>
            <div className="flex items-center gap-5">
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
