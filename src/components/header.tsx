"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Github, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/projects";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Open source", href: "#open-source" },
  { label: "Background", href: "#background" },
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
    <>
      <header className="sticky top-0 z-40 h-14 border-b border-border-strong bg-background/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center font-serif text-lg font-medium tracking-[-0.01em] text-foreground transition-opacity duration-150 hover:opacity-75"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[40px] items-center text-sm font-normal text-secondary transition-colors duration-150 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] text-secondary transition-colors duration-150 hover:bg-raised hover:text-foreground active:scale-[0.97]"
            >
              <Github strokeWidth={1.5} className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] text-secondary transition-colors duration-150 hover:bg-raised hover:text-foreground active:scale-[0.97]"
            >
              {mounted ? (
                isDark ? (
                  <Sun strokeWidth={1.5} className="h-4 w-4" />
                ) : (
                  <Moon strokeWidth={1.5} className="h-4 w-4" />
                )
              ) : (
                <span className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Non-sticky mobile quick-jump strip so scrolling keeps full viewport height */}
      <nav
        aria-label="Mobile section navigation"
        className="flex sm:hidden items-center justify-between border-b border-border bg-background px-4 text-xs font-medium text-secondary"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="inline-flex min-h-[44px] items-center px-1.5 transition-colors duration-150 hover:text-foreground"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </>
  );
}
