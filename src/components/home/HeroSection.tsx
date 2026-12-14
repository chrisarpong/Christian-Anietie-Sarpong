import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="border-b border-border py-16 sm:py-24 lg:py-32">
      <Container>
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.58fr)] lg:gap-20">
          <div className="max-w-3xl space-y-7">
            <p className="text-sm font-semibold tracking-wide text-accent-text">
              {profile.name} <span aria-hidden="true">·</span>{" "}
              {profile.location}
            </p>

            <h1 className="max-w-[15ch] font-display text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground [text-wrap:balance] sm:text-6xl lg:text-7xl">
              {siteConfig.home.heroHeadline}
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {profile.valueProposition}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button href="/projects" variant="primary" size="lg">
                {siteConfig.home.heroCtaPrimary}
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                {siteConfig.home.heroContactLabel}
              </Button>
            </div>
          </div>

          <figure
            aria-label="72 mission and embassy websites, each represented by one mark"
            className="flex min-h-64 flex-col justify-between bg-foreground p-6 text-background sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-background/20 pb-4 text-xs font-semibold uppercase tracking-[0.12em]">
              <span>{siteConfig.home.heroProofEyebrow}</span>
              <span aria-hidden="true">01</span>
            </div>
            <div className="mt-7 flex items-center justify-between gap-5">
              <div>
                <p className="font-display text-8xl font-semibold leading-none tracking-[-0.07em] sm:text-9xl">
                  {profile.highlights[0].value}
                </p>
                <p className="mt-2 max-w-40 text-sm font-medium leading-snug">
                  {profile.highlights[0].label}
                </p>
              </div>
              <svg
                aria-hidden="true"
                className="w-24 shrink-0 sm:w-28"
                fill="currentColor"
                viewBox="0 0 108 72"
              >
                {Array.from({ length: 72 }, (_, index) => (
                  <circle
                    cx={6 + (index % 9) * 12}
                    cy={6 + Math.floor(index / 9) * 8}
                    key={index}
                    r="2"
                  />
                ))}
              </svg>
            </div>
            <figcaption className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-background/20 pt-4">
              <p className="max-w-xs text-xs leading-relaxed opacity-85">
                {profile.highlights[0].detail}
              </p>
              <Link
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
                href="/projects/ministry-embassy-websites"
              >
                {siteConfig.home.heroProofCta} <span aria-hidden="true">↗</span>
              </Link>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
