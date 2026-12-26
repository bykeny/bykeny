"use client";

import { useState } from "react";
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

interface SkillFilter {
  id: string;
  label: string;
  categoryIds: string[] | "all";
}

const filters: SkillFilter[] = [
  { id: "all", label: "All", categoryIds: "all" },
  {
    id: "backend-data",
    label: "Backend & Data",
    categoryIds: ["languages", "backend", "databases"],
  },
  {
    id: "frontend",
    label: "Frontend & Mobile",
    categoryIds: ["frontend"],
  },
  {
    id: "testing-devops",
    label: "Testing & DevOps",
    categoryIds: ["testing", "cloud-devops-ai"],
  },
  {
    id: "ai-workflow",
    label: "AI Workflow",
    categoryIds: ["cloud-devops-ai"],
  },
];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const currentFilter =
    filters.find((f) => f.id === activeFilter) ?? filters[0];

  const visibleCategories =
    currentFilter.categoryIds === "all"
      ? portfolio.skills
      : portfolio.skills.filter((cat) =>
          currentFilter.categoryIds.includes(cat.id)
        );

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

          {/* Interactive filter pills */}
          <div
            role="group"
            aria-label="Filter technical skills"
            className="mt-6 flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-border bg-surface text-muted hover:border-accent/40 hover:text-foreground"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <div
                key={category.id}
                className="card-interactive flex w-full flex-col rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-accent">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
