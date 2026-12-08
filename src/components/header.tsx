"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Github, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/projects";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Repositories", href: "#repositories" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground transition-opacity duration-150 hover:opacity-80"
        >
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>{PROFILE.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors duration-150 hover:border-border hover:bg-surface hover:text-foreground active:scale-[0.97]"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors duration-150 hover:text-foreground active:scale-[0.97]"
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <span className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile section jump bar */}
      <nav
        aria-label="Mobile section navigation"
        className="flex sm:hidden items-center justify-between border-t border-border/70 px-4 py-2 text-xs font-medium text-muted-foreground"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="px-2 py-1 rounded-md transition-colors duration-150 hover:text-foreground"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
