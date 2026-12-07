import Image from "next/image";
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ProjectDeviceShowcase } from "@/components/projects/ProjectDeviceShowcase";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return {
      title: siteConfig.routes.projectDetail.title,
      description: siteConfig.routes.projectDetail.description,
    };
  }
  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

function ProjectDetailFallback() {
  return (
    <Container className="space-y-8 py-[var(--space-section)]">
      <div
        aria-hidden="true"
        className="animate-pulse space-y-8 motion-reduce:animate-none"
      >
        <div className="h-10 w-40 rounded-[var(--radius-md)] bg-surface-elevated" />
        <div className="aspect-[16/7] rounded-[var(--radius-lg)] bg-surface-elevated" />
        <div className="space-y-5 rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-10">
          <div className="h-5 w-32 rounded bg-surface-elevated" />
          <div className="h-10 max-w-2xl rounded bg-surface-elevated" />
          <div className="h-20 max-w-3xl rounded bg-surface-elevated" />
        </div>
      </div>
    </Container>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) notFound();

  const { sections, backToProjectsLabel, prevProjectLabel, nextProjectLabel } =
    siteConfig.projectsPage;
  const previousProject = projects[projectIndex - 1];
  const nextProject = projects[projectIndex + 1];
  const coverImage = project.images.find((image) => image.src !== null);

  return (
    <Container as="article" className="space-y-12 py-[var(--space-section)]">
      <Button href="/projects" variant="ghost" size="sm">
        <span aria-hidden="true">←</span> {backToProjectsLabel}
      </Button>

      {coverImage?.src && !project.deviceShowcase ? (
        <div className="relative aspect-[16/7] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
          <Image
            alt={coverImage.alt}
            className="object-cover"
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 1200px"
            src={coverImage.src}
          />
        </div>
      ) : null}

      <header className="relative isolate overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface px-6 py-10 sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="surface-grid pointer-events-none absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(90deg,black,transparent)]"
        />
        <div className="max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.period}</Badge>
            {project.categories.map((category) => (
              <Badge key={category} variant="outline">
                {category}
              </Badge>
            ))}
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground [text-wrap:balance] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <div className="grid gap-6 border-t border-border pt-6 md:grid-cols-[minmax(0,1.25fr)_minmax(16rem,0.75fr)]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">
                {sections.summary}
              </p>
              <p className="mt-2 text-base leading-relaxed text-muted sm:text-lg">
                {project.summary}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">
                {sections.role}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.role}
              </p>
            </div>
          </div>
          <div className="space-y-4 border-t border-border pt-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">
                {sections.techStack}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li key={tech}>
                    <Badge variant="outline">{tech}</Badge>
                  </li>
                ))}
              </ul>
            </div>
            {project.links.length ? (
              <div className="flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <Button
                    external={link.href.startsWith("http")}
                    href={link.href}
                    key={link.label}
                    size="sm"
                    variant="secondary"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </header>

      {project.deviceShowcase ? (
        <ProjectDeviceShowcase project={project} />
      ) : null}

      <section aria-labelledby="project-problem-heading">
        <Card>
          <CardHeader>
            <CardTitle as="h2" className="text-xl" id="project-problem-heading">
              {sections.problem}
            </CardTitle>
          </CardHeader>
          <CardContent className="max-w-4xl text-sm leading-relaxed text-muted sm:text-base">
            {project.problem}
          </CardContent>
        </Card>
      </section>

      {project.diagram ? (
        <section
          aria-labelledby="project-architecture-heading"
          className="space-y-5"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">
              {sections.diagram}
            </p>
            <h2
              className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              id="project-architecture-heading"
            >
              {sections.architecture}
            </h2>
            <p className="max-w-4xl text-sm leading-relaxed text-muted sm:text-base">
              {project.architecture}
            </p>
          </div>
          <ArchitectureDiagram diagram={project.diagram} id={project.slug} />
        </section>
      ) : (
        <section aria-labelledby="project-architecture-heading">
          <Card>
            <CardHeader>
              <CardTitle
                as="h2"
                className="text-xl"
                id="project-architecture-heading"
              >
                {sections.architecture}
              </CardTitle>
            </CardHeader>
            <CardContent className="max-w-4xl text-sm leading-relaxed text-muted sm:text-base">
              {project.architecture}
            </CardContent>
          </Card>
        </section>
      )}

      {project.keyDecisions?.length ? (
        <section
          aria-labelledby="project-decisions-heading"
          className="space-y-5"
        >
          <h2
            className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            id="project-decisions-heading"
          >
            {sections.keyDecisions}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {project.keyDecisions.map((decision, index) => (
              <Card as="article" key={decision.decision}>
                <CardHeader>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <CardTitle as="h3" className="pt-1">
                    {decision.decision}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-foreground">
                    {sections.tradeOffLabel}:{" "}
                  </span>
                  {decision.tradeOff}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      <div
        className={`grid gap-5 ${project.challenges ? "md:grid-cols-2" : ""}`}
      >
        {project.challenges ? (
          <section aria-labelledby="project-challenges-heading">
            <Card className="h-full">
              <CardHeader>
                <CardTitle
                  as="h2"
                  className="text-xl"
                  id="project-challenges-heading"
                >
                  {sections.challenges}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted sm:text-base">
                {project.challenges}
              </CardContent>
            </Card>
          </section>
        ) : null}
        <section aria-labelledby="project-outcome-heading">
          <Card className="h-full">
            <CardHeader>
              <CardTitle
                as="h2"
                className="text-xl"
                id="project-outcome-heading"
              >
                {sections.outcome}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-relaxed text-muted sm:text-base">
              {project.outcome}
            </CardContent>
          </Card>
        </section>
      </div>

      {project.images.length > 0 || (project.illustrations?.length ?? 0) > 0 ? (
        <section
          aria-labelledby="project-gallery-heading"
          className="space-y-5"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">
                {sections.images}
              </p>
              <h2
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                id="project-gallery-heading"
              >
                {project.title}
              </h2>
            </div>
            {project.images.length > 0 ? (
              <p className="text-sm text-muted">
                {siteConfig.projectsPage.galleryHint}
              </p>
            ) : null}
          </div>
          <ProjectGallery
            images={project.images}
            illustrations={project.illustrations}
          />
        </section>
      ) : null}

      <nav
        aria-label={`${prevProjectLabel} / ${nextProjectLabel}`}
        className="grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
      >
        {previousProject ? (
          <Link
            className="group rounded-[var(--radius-md)] border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-elevated"
            href={`/projects/${previousProject.slug}`}
          >
            <span className="block font-mono text-xs uppercase tracking-wider text-muted">
              ← {prevProjectLabel}
            </span>
            <span className="mt-2 block font-medium text-foreground group-hover:text-accent-text">
              {previousProject.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextProject ? (
          <Link
            className="group rounded-[var(--radius-md)] border border-border bg-surface p-4 text-left transition-colors hover:border-border-strong hover:bg-surface-elevated sm:text-right"
            href={`/projects/${nextProject.slug}`}
          >
            <span className="block font-mono text-xs uppercase tracking-wider text-muted">
              {nextProjectLabel} →
            </span>
            <span className="mt-2 block font-medium text-foreground group-hover:text-accent-text">
              {nextProject.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </Container>
  );
}
