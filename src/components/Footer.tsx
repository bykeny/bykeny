"use client";

import { ArrowUp, Pause, Play } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useMotion } from "./MotionProvider";

export function Footer() {
  const { motionPaused, toggleMotion, mounted } = useMotion();

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
        <p>
          &copy; {new Date().getFullYear()} {portfolio.name}. Built with Next.js,
          TypeScript &amp; Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <a
            href={portfolio.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-mono transition-colors hover:text-accent"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={mounted ? motionPaused : false}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
          >
            {mounted && motionPaused ? (
              <>
                <Play className="h-3 w-3 text-accent" aria-hidden="true" />
                <span>Enable motion</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 text-accent" aria-hidden="true" />
                <span>Pause motion</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
