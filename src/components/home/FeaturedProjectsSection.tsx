import Link from "next/link";
import { ProjectCardMedia } from "@/components/projects/ProjectCardMedia";
import { Reveal } from "@/components/motion/Reveal";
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
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function FeaturedProjectsSection() {
  const featured = projects.slice(0, 3);

  return (
    <section className="border-b border-border py-[var(--space-section)]">
      <Container className="space-y-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={siteConfig.home.featuredProjectsEyebrow}
            title={siteConfig.home.featuredProjectsTitle}
            description={siteConfig.home.featuredProjectsDescription}
          />
          <Button href="/projects" variant="secondary" className="self-start">
            {siteConfig.home.viewAllProjectsLabel}
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <Card
                interactive
                as="article"
                className="group flex h-full flex-col justify-between transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
              >
                <div>
                  <ProjectCardMedia project={project} />
                  <CardHeader>
                    <p className="font-mono text-xs text-accent-text">
                      {project.period}
                    </p>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.summary}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <ul className="flex flex-wrap gap-2">
                      {project.techStack.slice(0, 4).map((tech) => (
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
                    <span>{siteConfig.home.readCaseStudyLabel}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-150 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                    >
                      -&gt;
                    </span>
                  </Link>
                </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
