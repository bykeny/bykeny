import { Award, Briefcase, GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Timeline() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            03 / Experience &amp; Education
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Background &amp; timeline
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
          {/* Work Experience */}
          <Reveal delayMs={60}>
            <div className="mb-6 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-accent">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Experience
              </h3>
            </div>

            <ol className="relative ml-4 space-y-8 border-l border-border pl-6">
              {portfolio.experience.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background shadow-[0_0_0_4px_var(--accent-soft)]"
                  />
                  <div className="card-interactive rounded-2xl border border-border bg-surface p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-foreground">
                        {item.role}
                      </h4>
                      <span className="font-mono text-xs text-muted">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {item.organization}{" "}
                      <span className="font-normal text-muted">
                        · {item.location}
                      </span>
                    </p>
                    <ul className="mt-3.5 space-y-2">
                      {item.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Education */}
          <Reveal delayMs={120}>
            <div className="mb-6 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-accent">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Education
              </h3>
            </div>

            <ol className="relative ml-4 space-y-8 border-l border-border pl-6">
              {portfolio.education.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background shadow-[0_0_0_4px_var(--accent-soft)]"
                  />
                  <div className="card-interactive rounded-2xl border border-border bg-surface p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-foreground">
                        {item.degree}
                      </h4>
                      <span className="font-mono text-xs text-muted">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {item.institution}{" "}
                      <span className="font-normal text-muted">
                        · {item.location}
                      </span>
                    </p>
                    <ul className="mt-3.5 space-y-2">
                      {item.details.map((detail, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            {/* Certifications */}
            {portfolio.certifications.length > 0 && (
              <div className="mt-10">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-accent">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    Certifications
                  </h3>
                </div>

                <ul className="space-y-3">
                  {portfolio.certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="card-interactive rounded-2xl border border-border bg-surface p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-semibold text-foreground">
                          {cert.title}
                        </h4>
                        <span className="font-mono text-xs text-muted">
                          {cert.date}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-accent">
                        {cert.issuer}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
