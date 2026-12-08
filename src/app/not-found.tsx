import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-4">
        <p className="font-mono text-xs text-accent tabular-nums">404</p>
        <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em]">
          Page not found
        </h1>
        <p className="text-sm text-secondary">
          The requested page does not exist or has been moved
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-foreground px-4 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-90 active:scale-[0.97]"
          >
            <ArrowLeft strokeWidth={1.5} className="h-4 w-4" />
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
