import { Code2, Database, Server, Terminal } from "lucide-react";

export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-[328px] w-[308px] max-w-full items-center justify-center sm:h-[380px] sm:w-[376px]"
    >
      {/* Ambient blue aura */}
      <div
        className="pointer-events-none absolute h-[240px] w-[240px] rounded-full opacity-25 blur-3xl dark:opacity-30"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 72%)",
        }}
      />

      {/* Outer dashed rotating orbital ring */}
      <div className="animate-orbit-slow pointer-events-none absolute inset-0 rounded-full border border-dashed border-accent/30">
        <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_14px_var(--accent)]" />
      </div>

      {/* Inner solid reverse-rotating ring */}
      <div className="animate-orbit-reverse pointer-events-none absolute inset-6 rounded-full border border-accent/20 sm:inset-7">
        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]" />
      </div>

      {/* Centerpiece glass/tonal developer card */}
      <div className="relative z-10 w-[212px] rounded-2xl border border-accent/30 bg-surface/90 p-4 shadow-[0_24px_60px_-24px_var(--accent-glow)] backdrop-blur-md sm:w-[244px] sm:p-5">
        <div className="flex items-center justify-between border-b border-border/80 pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent/80" />
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
          </div>
          <span className="font-mono text-[11px] text-muted">bykeny.dev</span>
        </div>

        <div className="mt-4 flex items-center gap-2 font-mono text-sm font-semibold text-foreground">
          <Terminal className="h-4 w-4 text-accent" />
          <span>core.stack</span>
        </div>

        <ul className="mt-3.5 space-y-2 font-mono text-[11px] sm:text-xs">
          <li className="flex items-center justify-between rounded-lg border border-border/70 bg-background/80 px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 text-foreground/90">
              <Server className="h-3.5 w-3.5 text-accent" />
              .NET 10 / C#
            </span>
            <span className="text-[10px] text-muted">API</span>
          </li>
          <li className="flex items-center justify-between rounded-lg border border-border/70 bg-background/80 px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 text-foreground/90">
              <Code2 className="h-3.5 w-3.5 text-accent" />
              TS / React
            </span>
            <span className="text-[10px] text-muted">UI</span>
          </li>
          <li className="flex items-center justify-between rounded-lg border border-border/70 bg-background/80 px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 text-foreground/90">
              <Database className="h-3.5 w-3.5 text-accent" />
              PostgreSQL
            </span>
            <span className="text-[10px] text-muted">DATA</span>
          </li>
        </ul>

        <div className="mt-3.5 flex items-center justify-between font-mono text-[10px] text-muted">
          <span>Estonia · Remote</span>
          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            ready
          </span>
        </div>
      </div>

      {/* Floating pill: top-left */}
      <div className="animate-float pointer-events-none absolute left-0 top-1 z-20 rounded-full border border-accent/30 bg-surface/95 px-3 py-1 font-mono text-[11px] font-medium text-foreground shadow-lg backdrop-blur-md sm:-left-1 sm:top-4 sm:text-xs">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        .NET &amp; C#
      </div>

      {/* Floating pill: bottom-right */}
      <div className="animate-float-delayed pointer-events-none absolute bottom-1 right-0 z-20 rounded-full border border-accent/30 bg-surface/95 px-3 py-1 font-mono text-[11px] font-medium text-foreground shadow-lg backdrop-blur-md sm:-right-1 sm:bottom-4 sm:text-xs">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
        TypeScript &amp; React
      </div>
    </div>
  );
}
