import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: siteConfig.notFoundPage.title,
  description: siteConfig.notFoundPage.description,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const copy = siteConfig.notFoundPage;

  return (
    <Container as="section" className="flex min-h-[65vh] items-center py-20">
      <div className="surface-grid w-full rounded-[var(--radius-lg)] border border-border bg-surface p-7 sm:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-text">
          {copy.eyebrow}
        </p>
        <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold tracking-tight text-foreground [text-wrap:balance] sm:text-6xl">
          {copy.title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          {copy.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="primary">
            {copy.homeLinkLabel}
          </Button>
          <Button href="/projects" variant="secondary">
            {copy.projectsLinkLabel}
          </Button>
        </div>
      </div>
    </Container>
  );
}
