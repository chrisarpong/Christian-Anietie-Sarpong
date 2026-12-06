import { Reveal } from "@/components/motion/Reveal";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: siteConfig.projectsPage.title,
  description: siteConfig.projectsPage.description,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <Container as="section" className="space-y-12 py-[var(--space-section)]">
      <Reveal>
        <SectionHeading
          as="h1"
          eyebrow={siteConfig.projectsPage.eyebrow}
          title={siteConfig.projectsPage.title}
          description={siteConfig.projectsPage.description}
        />
      </Reveal>

      <ProjectsGrid projects={projects} />
    </Container>
  );
}
