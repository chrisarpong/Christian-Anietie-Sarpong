import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section className="border-y border-border py-[var(--space-section)]">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow={siteConfig.aboutPage.skillsEyebrow}
          title={siteConfig.aboutPage.skillsTitle}
          description={siteConfig.aboutPage.skillsDescription}
        />

        <dl className="grid gap-x-10 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="grid gap-2 border-t border-border py-4 sm:grid-cols-[10rem_1fr] sm:gap-5"
            >
              <dt className="font-semibold text-foreground">
                {group.category}
              </dt>
              <dd className="text-sm leading-relaxed text-muted">
                {group.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
