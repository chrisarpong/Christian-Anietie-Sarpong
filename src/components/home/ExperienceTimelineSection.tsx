import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { siteConfig } from "@/data/site";

export function ExperienceTimelineSection() {
  return (
    <section className="border-b border-border py-[var(--space-section)]">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={siteConfig.home.experienceEyebrow}
          title={siteConfig.home.experienceTitle}
          description={siteConfig.home.experienceDescription}
        />

        <ol className="relative space-y-8 border-l border-border pl-6 sm:pl-8">
          {experience.map((item, index) => (
            <li key={item.id} className="relative">
              <Reveal delay={index * 0.04}>
                <div className="relative rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute top-6 -left-[1.95rem] size-3 rounded-full border-2 border-background bg-accent sm:-left-[2.45rem]"
                  />

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-accent-text">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <Badge variant="outline">{item.employmentType}</Badge>
                      <span className="font-mono text-xs text-muted">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="[text-wrap:pretty]">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
