import Image from "next/image";
import type { Project, ProjectImage } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { ProjectIllustration } from "@/components/projects/ProjectIllustration";

export function ProjectCardMedia({ project }: { project: Project }) {
  const image = project.images.find(
    (candidate): candidate is ProjectImage => candidate.src.length > 0
  );
  const liveLink = project.links.find((link) => link.href.startsWith("http"));

  if (image && project.deviceShowcase && liveLink) {
    const hostname = liveLink.href
      .replace(/^https?:\/\//, "")
      .replace(/\/$/, "");

    return (
      <div className="-mx-6 -mt-6 mb-5 flex aspect-[16/9] flex-col overflow-hidden rounded-t-[calc(var(--radius-lg)-1px)] border-b border-border bg-[#111318]">
        <div
          aria-hidden="true"
          className="flex h-8 shrink-0 items-center gap-1.5 bg-[#171a20] px-3"
        >
          <span className="size-1.5 rounded-full bg-[#fa6860]" />
          <span className="size-1.5 rounded-full bg-[#f2bd4d]" />
          <span className="size-1.5 rounded-full bg-[#4fbd75]" />
          <span className="ml-2 min-w-0 flex-1 truncate rounded-sm bg-[#0c0e12] px-2 py-1 text-center font-mono text-[0.58rem] text-muted">
            {hostname}
          </span>
          <span className="ml-1 inline-flex shrink-0 items-center gap-1 font-mono text-[0.55rem] uppercase tracking-wider text-accent-text">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-accent"
            />
            {liveLink.label}
          </span>
        </div>
        <div className="relative min-h-0 flex-1 bg-background">
          <Image
            alt={image.alt}
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 420px"
            src={image.src}
          />
        </div>
      </div>
    );
  }

  if (image) {
    return (
      <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/9] overflow-hidden rounded-t-[calc(var(--radius-lg)-1px)] border-b border-border bg-surface-elevated">
        <Image
          alt={image.alt}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 420px"
          src={image.src}
        />
        {image.kind === "capture" ? (
          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-white backdrop-blur-sm">
            {siteConfig.projectsPage.liveCaptureBadge}
          </span>
        ) : null}
      </div>
    );
  }

  if (project.illustrations?.[0]) {
    return (
      <div className="-mx-6 -mt-6 mb-5 overflow-hidden rounded-t-[calc(var(--radius-lg)-1px)] border-b border-border bg-background">
        <ProjectIllustration illustration={project.illustrations[0]} />
      </div>
    );
  }

  if (!liveLink?.href) return null;

  const hostname = liveLink.href.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className="surface-grid relative -mx-6 -mt-6 mb-5 flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-t-[calc(var(--radius-lg)-1px)] border-b border-border bg-background p-5">
      <div className="flex items-center justify-between gap-2">
        <div aria-hidden="true" className="flex items-center gap-1.5">
          <span className="size-2 rounded-full border border-border-strong" />
          <span className="size-2 rounded-full border border-border-strong" />
          <span className="size-2 rounded-full border border-border-strong" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-accent/35 bg-accent-subtle px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-accent-text">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-accent"
          />
          {liveLink.label}
        </span>
      </div>

      <div className="space-y-1">
        <p className="font-mono text-xs text-muted">{project.period}</p>
        <p className="truncate font-mono text-sm font-semibold text-foreground sm:text-base">
          {hostname}
        </p>
      </div>
    </div>
  );
}
