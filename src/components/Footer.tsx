import { ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
        <p>
          &copy; {new Date().getFullYear()} {portfolio.name}. Built with Next.js,
          TypeScript &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-5">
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
        </div>
      </div>
    </footer>
  );
}
