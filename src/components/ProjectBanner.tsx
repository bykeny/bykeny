import type { ProjectBannerKind } from "@/data/portfolio";

interface ProjectBannerProps {
  kind: ProjectBannerKind;
  label: string;
  metric: string;
}

function BannerMotif({ kind }: { kind: ProjectBannerKind }) {
  switch (kind) {
    case "payrun":
      return (
        <svg
          viewBox="0 0 180 72"
          className="h-16 w-auto text-accent"
          fill="none"
          aria-hidden="true"
        >
          <rect x="6" y="20" width="44" height="32" rx="7" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" fill="currentColor" fillOpacity="0.08" />
          <circle cx="28" cy="36" r="5" fill="currentColor" fillOpacity="0.85" />
          <path d="M50 36H68" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="68" y="20" width="44" height="32" rx="7" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.5" fill="currentColor" fillOpacity="0.14" />
          <path d="M84 36L89 41L98 31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M112 36H130" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="130" y="20" width="44" height="32" rx="7" stroke="#10b981" strokeOpacity="0.7" strokeWidth="1.5" fill="#10b981" fillOpacity="0.1" />
          <circle cx="152" cy="36" r="5" fill="#10b981" fillOpacity="0.9" />
        </svg>
      );
    case "tiltguard":
      return (
        <svg
          viewBox="0 0 180 72"
          className="h-16 w-auto text-accent"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="128" cy="36" r="28" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="128" cy="36" r="18" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <path
            d="M128 24L139 28.5V36C139 42.5 134 46.5 128 49C122 46.5 117 42.5 117 36V28.5L128 24Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="M8 44H28L38 24L50 50L62 32L72 40H90"
            stroke="currentColor"
            strokeOpacity="0.85"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fielddesk":
      return (
        <svg
          viewBox="0 0 180 72"
          className="h-16 w-auto text-accent"
          fill="none"
          aria-hidden="true"
        >
          <rect x="8" y="12" width="58" height="48" rx="6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" fill="currentColor" fillOpacity="0.06" />
          <path d="M18 25H54M18 35H48M18 45H40" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <path d="M66 36C82 36 86 24 106 24" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.4" strokeDasharray="3 3" />
          <path d="M66 36C82 36 86 48 106 48" stroke="#10b981" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="3 3" />
          <rect x="106" y="13" width="64" height="20" rx="5" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.4" fill="currentColor" fillOpacity="0.14" />
          <path d="M116 23H154" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="106" y="39" width="64" height="20" rx="5" stroke="#10b981" strokeOpacity="0.65" strokeWidth="1.4" fill="#10b981" fillOpacity="0.1" />
          <path d="M116 49L120 53L127 46" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M134 49H158" stroke="#10b981" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "allowance":
      return (
        <svg
          viewBox="0 0 180 72"
          className="h-16 w-auto text-accent"
          fill="none"
          aria-hidden="true"
        >
          <rect x="10" y="24" width="38" height="24" rx="6" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.4" fill="currentColor" fillOpacity="0.08" />
          <circle cx="29" cy="36" r="4" fill="currentColor" />
          <path d="M48 36H70" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" />
          <polygon points="90,14 114,36 90,58 66,36" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.14" />
          <path d="M114 36H132" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="148" cy="20" r="6" stroke="#10b981" strokeWidth="1.6" fill="#10b981" fillOpacity="0.2" />
          <circle cx="148" cy="36" r="6" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.2" />
          <circle cx="148" cy="52" r="6" stroke="#f59e0b" strokeWidth="1.6" fill="#f59e0b" fillOpacity="0.2" />
          <path d="M114 36L142 20M114 36L142 52" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.3" strokeDasharray="3 3" />
        </svg>
      );
    case "maze":
      return (
        <svg
          viewBox="0 0 180 72"
          className="h-16 w-auto text-accent"
          fill="none"
          aria-hidden="true"
        >
          <rect x="18" y="8" width="144" height="56" rx="8" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" fill="currentColor" fillOpacity="0.05" />
          <path d="M18 28H64M94 8V38H126M52 64V44H94M132 64V46H162" stroke="currentColor" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <path d="M36 48L86 18L138 30" stroke="currentColor" strokeOpacity="0.22" strokeWidth="14" strokeLinecap="round" />
          <circle cx="38" cy="48" r="5" fill="currentColor" />
          <polygon points="146,24 152,32 146,40 140,32" fill="#f59e0b" fillOpacity="0.85" />
        </svg>
      );
  }
}

export function ProjectBanner({ kind, label, metric }: ProjectBannerProps) {
  return (
    <div className="bg-tech-grid relative mb-5 flex h-28 items-center justify-between overflow-hidden rounded-xl border border-border/80 bg-background px-4 sm:px-5">
      {/* Subtle blue radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 220px 120px at 82% 50%, var(--accent-glow) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 flex min-w-0 flex-col gap-2">
        <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted">
          {label}
        </span>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/25 bg-surface/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {metric}
        </span>
      </div>

      <div className="relative z-10 hidden shrink-0 sm:block">
        <BannerMotif kind={kind} />
      </div>
    </div>
  );
}
