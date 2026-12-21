import { Compass } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            01 / About
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            How I build software
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7" delayMs={60}>
            <div className="space-y-4 text-base leading-relaxed text-muted">
              {portfolio.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {portfolio.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg border border-border bg-surface px-4 py-3"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-5" delayMs={120}>
            <div className="h-full rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  Currently focused on
                </h3>
              </div>

              <ul className="mt-5 space-y-3.5">
                {portfolio.currentlyWorkingOn.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
