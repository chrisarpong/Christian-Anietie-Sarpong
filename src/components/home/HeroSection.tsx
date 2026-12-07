import { CvDownloadButton } from "@/components/home/CvDownloadButton";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="surface-grid relative overflow-hidden border-b border-border py-[var(--space-section)]">
      <Container>
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.68fr)] lg:gap-16">
          <Reveal>
            <div className="max-w-2xl space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="accent">{profile.title}</Badge>
                <span className="font-mono text-xs text-muted">
                  {siteConfig.home.heroStatusLabel}
                </span>
              </div>

              <h1 className="max-w-[14ch] font-display text-4xl font-bold tracking-tight text-foreground [text-wrap:balance] sm:text-5xl lg:text-6xl">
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

          <figure className="relative mx-auto aspect-[4/4.4] w-full max-w-[22rem] overflow-hidden rounded-[var(--radius-lg)] border border-border-strong bg-[#101114] shadow-[0_28px_70px_-35px_rgba(0,0,0,0.9)] sm:max-w-[25rem] lg:mx-0 lg:justify-self-end">
            <Image
              alt={`${profile.name} — ${profile.title}`}
              className="object-cover object-[50%_38%]"
              fill
              preload
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 55vw, 360px"
              src={profile.portrait}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/85">
                {profile.location}
              </span>
              <span className="rounded-full border border-white/30 bg-black/35 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white">
                {profile.initials}
              </span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
