import { CvDownloadButton } from "@/components/home/CvDownloadButton";
import { HeroOrbitalAccent } from "@/components/home/HeroOrbitalAccent";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section className="surface-grid relative overflow-hidden border-b border-border py-[var(--space-section)]">
      <Container>
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <Reveal>
            <div className="max-w-2xl space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="accent">{profile.title}</Badge>
                <span className="font-mono text-xs text-muted">
                  {siteConfig.home.heroStatusLabel}
                </span>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground [text-wrap:balance] sm:text-5xl lg:text-6xl">
                {profile.name}
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-muted [text-wrap:pretty] sm:text-xl">
                {profile.valueProposition}
              </p>

              <div className="flex flex-wrap items-start gap-4 pt-2">
                <Button href="/projects" variant="primary" size="lg">
                  {siteConfig.home.heroCtaPrimary}
                </Button>
                <CvDownloadButton
                  cvUrl={profile.cvUrl}
                  label={siteConfig.home.heroCtaSecondary}
                  unavailableNote={profile.cvUnavailableNote}
                />
              </div>
            </div>
          </Reveal>

          <div className="hidden justify-center sm:flex lg:justify-end">
            <HeroOrbitalAccent />
          </div>
        </div>
      </Container>
    </section>
  );
}
