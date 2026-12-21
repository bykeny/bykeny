import {
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  TestTube2,
  type LucideIcon,
} from "lucide-react";
import { portfolio, type SkillCategoryIcon } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const iconMap: Record<SkillCategoryIcon, LucideIcon> = {
  code: Code2,
  server: Server,
  layout: Layout,
  database: Database,
  test: TestTube2,
  cloud: Cloud,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            04 / Technical Skills
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Tools &amp; technologies
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <Reveal
                key={category.id}
                delayMs={Math.min(index * 50, 200)}
                className="flex"
              >
                <div className="flex w-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold tracking-tight text-foreground">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground/85 transition-colors hover:border-accent/40 hover:text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
