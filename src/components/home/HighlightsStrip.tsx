import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";

export function HighlightsStrip() {
  const supportingHighlights = profile.highlights.slice(1);

  return (
    <section
      aria-label="Additional project highlights"
      className="border-b border-border bg-surface/50"
    >
      <Container>
        <dl className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {supportingHighlights.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1.5 py-7 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {item.label}
              </dt>
              <dd className="order-first font-display text-3xl font-bold tracking-tight text-accent-text sm:text-4xl">
                {item.value}
              </dd>
              <dd className="text-sm leading-relaxed text-muted [text-wrap:pretty]">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
