import { Reveal } from "@/components/motion/Reveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { aiAssistedDevelopment, skillGroups } from "@/data/skills";

export function SkillsSection() {
  return (
    <section className="py-[var(--space-section)]">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={siteConfig.home.skillsEyebrow}
          title={siteConfig.home.skillsTitle}
          description={siteConfig.home.skillsDescription}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.04}>
              <Card className="h-full">
                <CardHeader>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-text">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <CardTitle>{group.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1.5 text-sm text-muted">
                    {group.items.map((skill) => (
                      <li key={skill} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/80"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent-text">
              {siteConfig.home.aiWorkflowLabel}
            </span>
            <p className="text-sm text-muted [text-wrap:pretty]">
              {aiAssistedDevelopment}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
