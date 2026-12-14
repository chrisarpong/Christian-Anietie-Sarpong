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
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { designSystemContent } from "@/data/designSystem";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = {
  ...createPageMetadata({
    title: designSystemContent.title,
    description: designSystemContent.description,
    path: "/design",
  }),
  robots: { index: false, follow: false },
};

export default function DesignPage() {
  const { palette, typography, tokens, components } =
    designSystemContent.sections;

  return (
    <div className="divide-y divide-border">
      {/* Intro Band */}
      <section className="surface-grid border-b border-border py-[var(--space-section)]">
        <Container>
          <Reveal>
            <div className="max-w-3xl space-y-5">
              <Badge variant="accent">{designSystemContent.eyebrow}</Badge>
              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground [text-wrap:balance] sm:text-5xl">
                {designSystemContent.title}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-muted [text-wrap:pretty]">
                {designSystemContent.description}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ThemeToggle showLabel />
                <Button href="/" variant="secondary">
                  {components.homeCtaLabel}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 01 Color Palette */}
      <section className="py-[var(--space-section)]">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow={palette.eyebrow}
            title={palette.title}
            description={palette.description}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {palette.swatches.map((swatch, index) => (
              <Reveal key={swatch.token} delay={index * 0.04}>
                <Card className="h-full">
                  <div
                    aria-hidden="true"
                    className={`h-20 w-full rounded-[var(--radius-md)] ${swatch.swatchClass}`}
                  />
                  <CardHeader className="mt-4">
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle>{swatch.name}</CardTitle>
                      <Badge variant="outline">{swatch.token}</Badge>
                    </div>
                    <CardDescription>{swatch.usage}</CardDescription>
                  </CardHeader>
                  <CardFooter className="font-mono text-xs text-muted">
                    <span>Dark: {swatch.darkValue}</span>
                    <span>Light: {swatch.lightValue}</span>
                  </CardFooter>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 02 Typography */}
      <section className="py-[var(--space-section)]">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow={typography.eyebrow}
            title={typography.title}
            description={typography.description}
          />
          <div className="grid gap-6">
            {typography.specimens.map((specimen) => (
              <Card key={specimen.variable}>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div className="flex items-center gap-2.5">
                    <Badge variant="accent">{specimen.role}</Badge>
                    <span className="font-mono text-xs text-muted">
                      {specimen.family}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {specimen.variable}
                  </span>
                </div>
                <CardContent className="space-y-3">
                  <p
                    className={
                      specimen.role === "Display"
                        ? "font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                        : specimen.role === "Technical Mono"
                          ? "font-mono text-sm tracking-wide text-accent-text"
                          : "max-w-2xl text-base leading-relaxed text-foreground"
                    }
                  >
                    {specimen.sample}
                  </p>
                  <p className="text-sm text-muted">{specimen.notes}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 03 Tokens */}
      <section className="py-[var(--space-section)]">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow={tokens.eyebrow}
            title={tokens.title}
            description={tokens.description}
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{tokens.spacingCardTitle}</CardTitle>
              </CardHeader>
              <CardContent className="divide-y divide-border">
                {tokens.spacingAndRadius.map((item) => (
                  <div
                    key={item.variable}
                    className="space-y-1 py-3 first:pt-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {item.name}
                      </span>
                      <code className="font-mono text-xs text-accent-text">
                        {item.variable}
                      </code>
                    </div>
                    <p className="font-mono text-xs text-muted">{item.value}</p>
                    <p className="text-xs text-muted">{item.notes}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{tokens.motionCardTitle}</CardTitle>
              </CardHeader>
              <CardContent className="divide-y divide-border">
                {tokens.motion.map((item) => (
                  <div
                    key={item.variable}
                    className="space-y-1 py-3 first:pt-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {item.name}
                      </span>
                      <code className="font-mono text-xs text-accent-text">
                        {item.variable}
                      </code>
                    </div>
                    <p className="font-mono text-xs text-muted">{item.value}</p>
                    <p className="text-xs text-muted">{item.notes}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* 04 Reusable Components */}
      <section className="py-[var(--space-section)]">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow={components.eyebrow}
            title={components.title}
            description={components.description}
          />

          {/* Buttons & Badges */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{components.buttonsLabel}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">
                    {components.buttonVariants.primary}
                  </Button>
                  <Button variant="secondary">
                    {components.buttonVariants.secondary}
                  </Button>
                  <Button variant="ghost">
                    {components.buttonVariants.ghost}
                  </Button>
                  <Button variant="link" href="/projects">
                    {components.buttonVariants.link}
                  </Button>
                </div>
                <div className="space-y-2 border-t border-border pt-4">
                  <p className="font-mono text-xs text-muted">
                    {components.buttonVariants.sizesLabel}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="sm" variant="secondary">
                      {components.buttonVariants.sizeSmall}
                    </Button>
                    <Button size="md" variant="secondary">
                      {components.buttonVariants.sizeMedium}
                    </Button>
                    <Button size="lg" variant="primary">
                      {components.buttonVariants.sizeLarge}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{components.badgesLabel}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="neutral">
                    {components.badgeLabels.neutral}
                  </Badge>
                  <Badge variant="accent">
                    {components.badgeLabels.accent}
                  </Badge>
                  <Badge variant="outline">
                    {components.badgeLabels.outline}
                  </Badge>
                </div>

                <div className="space-y-2 border-t border-border pt-4">
                  <p className="font-mono text-xs text-muted">
                    {components.themeAndLayoutLabel}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <ThemeToggle showLabel />
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {components.themeToggleCaption}
                  </p>
                  <p className="text-xs leading-relaxed text-muted">
                    {components.containerCaption}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {components.cardsLabel}
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <p className="font-mono text-xs text-muted">
                    {components.cardSamples.staticEyebrow}
                  </p>
                  <CardTitle>{components.cardSamples.staticTitle}</CardTitle>
                  <CardDescription>
                    {components.cardSamples.staticBody}
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Badge variant="outline">
                    {components.cardSamples.staticFooter}
                  </Badge>
                </CardFooter>
              </Card>

              <Card interactive>
                <CardHeader>
                  <p className="font-mono text-xs text-accent-text">
                    {components.cardSamples.interactiveEyebrow}
                  </p>
                  <CardTitle>
                    {components.cardSamples.interactiveTitle}
                  </CardTitle>
                  <CardDescription>
                    {components.cardSamples.interactiveBody}
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Badge variant="accent">
                    {components.cardSamples.interactiveTag}
                  </Badge>
                </CardFooter>
              </Card>
            </div>
          </div>

          {/* Reveal */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {components.revealLabel}
              </h3>
              <p className="max-w-2xl text-sm text-muted">
                {components.revealDescription}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {components.revealCards.map((item, idx) => (
                <Reveal key={item.index} delay={idx * 0.08}>
                  <Card interactive className="h-full">
                    <CardHeader>
                      <span className="font-mono text-xs text-accent-text">
                        {item.index}
                      </span>
                      <CardTitle>{item.title}</CardTitle>
                      <CardDescription>{item.body}</CardDescription>
                    </CardHeader>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
