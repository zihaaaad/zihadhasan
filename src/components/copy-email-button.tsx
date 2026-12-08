"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  variant?: "button" | "inline";
  className?: string;
}

export function CopyEmailButton({
  email,
  label = "Copy email",
  variant = "button",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard write may fail if browser denies permission
    }
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied" : `Copy ${email}`}
        className={`inline-flex h-11 sm:h-10 items-center justify-center gap-2 rounded-[4px] border border-border-strong bg-surface px-3.5 text-xs font-medium text-secondary transition-colors duration-150 hover:bg-raised hover:text-foreground active:scale-[0.97] ${className}`}
      >
        {copied ? (
          <>
            <Check strokeWidth={1.5} className="h-4 w-4 text-accent" />
            <span className="text-foreground">Copied</span>
          </>
        ) : (
          <>
            <Copy strokeWidth={1.5} className="h-4 w-4" />
            <span>{label}</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email copied" : `Copy ${email}`}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border-strong bg-surface px-5 text-sm font-medium text-foreground transition-colors transition-transform duration-150 hover:bg-raised active:scale-[0.97] ${className}`}
    >
      {copied ? (
        <>
          <Check strokeWidth={1.5} className="h-4 w-4 text-accent" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy strokeWidth={1.5} className="h-4 w-4 text-secondary" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
