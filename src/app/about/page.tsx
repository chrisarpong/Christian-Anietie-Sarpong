import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: profile.aboutStory.title,
  description: profile.aboutStory.lead,
  path: "/about",
});

export default function AboutPage() {
  const { aboutStory } = profile;

  return (
    <div className="divide-y divide-border">
      <section className="surface-grid border-b border-border py-[var(--space-section)]">
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-6">
              <SectionHeading
                as="h1"
                eyebrow={aboutStory.eyebrow}
                title={aboutStory.title}
                description={aboutStory.lead}
              />
              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/contact" variant="primary">
                  {siteConfig.aboutPage.ctaLabel}
                </Button>
                <Button href="/projects" variant="secondary">
                  {siteConfig.home.heroCtaPrimary}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-[var(--space-section)]">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow={siteConfig.aboutPage.storyEyebrow}
            title={siteConfig.aboutPage.storyTitle}
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {aboutStory.chapters.map((chapter, index) => (
              <Reveal key={chapter.index} delay={index * 0.06}>
                <Card className="h-full">
                  <CardHeader>
                    <span className="font-mono text-xs text-accent-text">
                      {chapter.index}
                    </span>
                    <CardTitle>{chapter.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm leading-relaxed text-muted [text-wrap:pretty]">
                    <p className="font-medium text-foreground">
                      {chapter.summary}
                    </p>
                    <ul className="space-y-2.5">
                      {chapter.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <details className="group border-t border-border pt-3">
                      <summary className="min-h-10 cursor-pointer font-medium text-accent-text marker:text-accent">
                        {siteConfig.aboutPage.chapterDetailsLabel}
                      </summary>
                      <p className="pt-2">{chapter.body}</p>
                    </details>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-[var(--space-section)]">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <SectionHeading
              eyebrow={siteConfig.aboutPage.educationEyebrow}
              title={siteConfig.aboutPage.educationTitle}
            />
            <div className="space-y-4">
              {aboutStory.education.map((edu) => (
                <Card key={edu.credential}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {edu.credential}
                    </h3>
                    <Badge variant="outline">{edu.period}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeading
              eyebrow={siteConfig.aboutPage.certificationsEyebrow}
              title={siteConfig.aboutPage.certificationsTitle}
            />
            <Card>
              <CardContent className="mt-0">
                <ul className="space-y-3 text-sm text-foreground">
                  {aboutStory.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
}
