"use client";

import Link from "next/link";
import { useState } from "react";
import { ProjectCardMedia } from "@/components/projects/ProjectCardMedia";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { siteConfig } from "@/data/site";

interface ProjectsGridProps {
  projects: Project[];
}

type ActiveFilter = "All" | ProjectCategory;

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [selected, setSelected] = useState<ActiveFilter>("All");
  const { projectsPage } = siteConfig;

  const filters: ActiveFilter[] = [
    "All",
    ...(projectCategories as ProjectCategory[]),
  ];

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(selected));

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={projectsPage.filterGroupLabel}
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const isActive = selected === filter;
            const label =
              filter === "All" ? projectsPage.filterAllLabel : filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelected(filter)}
                className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-pill)] border px-4 py-1.5 font-mono text-xs tracking-wide transition-colors duration-150 ${
                  isActive
                    ? "border-accent bg-accent-subtle font-semibold text-accent-text"
                    : "border-border-strong bg-surface text-muted hover:border-foreground/45 hover:text-foreground"
                }`}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent"
                  />
                ) : null}
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="font-mono text-xs uppercase tracking-wider text-muted"
        >
          {filtered.length} {projectsPage.showingCountSuffix}
        </p>
      </div>

      {filtered.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="mt-0 text-sm text-muted">
            {projectsPage.emptyFilterMessage}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <Card
              key={project.slug}
              interactive
              as="article"
              className="group flex h-full flex-col justify-between transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
            >
              <div>
                <ProjectCardMedia project={project} />
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs text-accent-text">
                      {project.period}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.categories.map((cat) => (
                        <Badge key={cat} variant="accent">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <CardTitle as="h2" className="pt-1">
                    {project.title}
                  </CardTitle>
                  <CardDescription>{project.summary}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted">
                    {project.role}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <li key={tech}>
                        <Badge variant="outline">{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>

              <CardFooter className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {project.links.map((projectLink) =>
                    projectLink.href ? (
                      <Button
                        external={projectLink.href.startsWith("http")}
                        href={projectLink.href}
                        key={projectLink.label}
                        size="sm"
                        variant="secondary"
                      >
                        {projectLink.label} <span aria-hidden="true">↗</span>
                      </Button>
                    ) : null
                  )}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex min-h-10 items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent-text transition-colors hover:text-foreground"
                >
                  <span>{projectsPage.readCaseStudyLabel}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-150 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                  >
                    -&gt;
                  </span>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
