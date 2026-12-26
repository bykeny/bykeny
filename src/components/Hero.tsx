import {
  ArrowDown,
  ArrowDownRight,
  Cpu,
  Database,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { HeroCanvas } from "./HeroCanvas";
import { HeroVisual } from "./HeroVisual";
import { RippleLink } from "./RippleLink";

const capabilities = [
  {
    icon: Server,
    title: "Backend & APIs",
    detail: ".NET 10, ASP.NET Core, SignalR",
  },
  {
    icon: Layers,
    title: "Full-Stack Web",
    detail: "TypeScript, React, Next.js, Node",
  },
  {
    icon: Database,
    title: "Data Integrity",
    detail: "PostgreSQL, pgvector, EF Core",
  },
  {
    icon: Cpu,
    title: "AI & Delivery",
    detail: "Guardrails, Eval Gates, Docker CI",
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60"
    >
      {/* Masked drifting code-token canvas */}
      <HeroCanvas />

      {/* Subtle ambient radial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-[440px] w-[720px] rounded-full opacity-20 blur-3xl dark:opacity-18"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--accent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 sm:pb-16 sm:pt-24 lg:px-8 lg:pt-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & CTAs */}
          <div className="lg:col-span-7">
            {/* Status badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur-sm">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{portfolio.availability}</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              {portfolio.name}
            </h1>

            <p className="mt-3 text-xl font-medium tracking-tight text-foreground/90 sm:text-2xl">
              {portfolio.role}{" "}
              <span className="text-accent">· {portfolio.roleEmphasis}</span>
            </p>
            <p className="mt-1.5 font-mono text-sm text-muted">
              {portfolio.roleSubline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
              {portfolio.heroSummary}
            </p>

            {/* Primary pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <RippleLink
                href="#projects"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-all duration-200 hover:opacity-90"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </RippleLink>
              <RippleLink
                href={portfolio.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Kanan_Ramazanov_Resume.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface/90 px-6 text-sm font-medium text-foreground backdrop-blur-sm transition-colors duration-200 hover:border-accent/50 hover:bg-surface-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </RippleLink>
            </div>

            {/* Social icon links & metadata */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div className="flex items-center gap-2">
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/90 text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={portfolio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/90 text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${portfolio.email}`}
                  aria-label={`Send email to ${portfolio.email}`}
                  title={portfolio.email}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/90 text-muted transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div
                className="hidden h-5 w-px bg-border sm:block"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {portfolio.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-emerald-500"
                    aria-hidden="true"
                  />
                  {portfolio.workAuthorization}
                </span>
              </div>
            </div>
          </div>

          {/* Right column (desktop) / below copy (mobile): Orbital stack visual */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        {/* Bottom capability strip + scroll cue */}
        <div className="mt-14 border-t border-border/70 pt-8 sm:mt-16">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-xl border border-border/80 bg-surface/75 px-3.5 py-3 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold text-foreground">
                      {cap.title}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    {cap.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <a
              href="#about"
              aria-label="Scroll to About section"
              className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <span className="font-mono text-xs text-muted">
              &lt;build reliable software /&gt;
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
