import fs from "node:fs";
import path from "node:path";
import { ExternalLink, Github, Gitlab, Info, Lock } from "lucide-react";
import { portfolio, type ProjectBadgeTone } from "@/data/portfolio";
import { ProjectBanner } from "./ProjectBanner";
import { ProjectScreenshot } from "./ProjectScreenshot";
import { Reveal } from "./Reveal";

function hasPublicAsset(src: string): boolean {
  const relative = src.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", relative));
}

const badgeStyles: Record<ProjectBadgeTone, string> = {
  live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  progress:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  hackathon:
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400",
  private:
    "border-border bg-surface-hover text-muted",
};

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            02 / Featured Projects
          </p>
          <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Selected engineering work
            </h2>
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              <span>More on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolio.projects.map((project, index) => (
            <Reveal
              key={project.id}
              delayMs={Math.min(index * 60, 240)}
              className="flex"
            >
              <article className="card-interactive group flex w-full flex-col justify-between rounded-2xl border border-border bg-surface p-6">
                <div>
                  {project.screenshot &&
                  hasPublicAsset(project.screenshot.src) ? (
                    <ProjectScreenshot
                      src={project.screenshot.src}
                      alt={project.screenshot.alt}
                    />
                  ) : project.banner ? (
                    <ProjectBanner
                      kind={project.banner.kind}
                      label={project.banner.label}
                      metric={project.banner.metric}
                    />
                  ) : null}

                  {/* Header */}
                  <div>
                    <div className="flex flex-wrap-reverse items-start justify-between gap-x-3 gap-y-1.5 sm:flex-nowrap">
                      <h3 className="min-w-0 text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
                        {project.title}
                      </h3>

                      <div className="flex shrink-0 items-center gap-2 pt-0.5">
                        {project.badge && (
                          <span
                            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                              badgeStyles[project.badge.tone]
                            }`}
                          >
                            {project.badge.tone === "private" && (
                              <Lock className="h-3 w-3" aria-hidden="true" />
                            )}
                            {project.badge.label}
                          </span>
                        )}
                        <span className="whitespace-nowrap font-mono text-xs text-muted">
                          {project.year}
                        </span>
                      </div>
                    </div>

                    <p className="mt-1 text-sm text-muted">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-muted sm:text-[13px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Optional cold-start note */}
                  {project.demoNote && (
                    <p className="mt-4 flex items-start gap-2 rounded-md border border-border bg-background/60 px-3 py-2 text-xs text-muted">
                      <Info
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{project.demoNote}</span>
                    </p>
                  )}
                </div>

                {/* Footer: Tech badges & links */}
                <div className="mt-6 border-t border-border/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    )}

                    {project.gitlabUrl && (
                      <a
                        href={project.gitlabUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
                      >
                        <Gitlab className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Source Code (GitLab)</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-opacity hover:opacity-80"
                      >
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.isPrivate &&
                      !project.githubUrl &&
                      !project.gitlabUrl &&
                      !project.liveUrl && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Private repo · Happy to discuss</span>
                        </span>
                      )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
