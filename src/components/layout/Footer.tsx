import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_1fr] md:gap-8">
          <div className="space-y-3">
            <Link
              href="/"
              className="font-display text-lg font-semibold text-foreground hover:text-accent-text"
            >
              {profile.name}
            </Link>
            <p className="max-w-sm text-sm leading-6 text-muted">
              {siteConfig.footerIntroLabel}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-10 items-center text-sm font-medium text-accent-text underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
            >
              {profile.email}
            </a>
          </div>

          <nav aria-label={siteConfig.footerNavLabel}>
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {siteConfig.footerNavLabel}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-foreground transition-colors hover:text-accent-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={profile.cvUrl ?? "/contact"}
                  className="inline-flex min-h-10 items-center text-sm text-foreground transition-colors hover:text-accent-text"
                >
                  {siteConfig.headerCtaLabel}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {siteConfig.footerContactLabel}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {profile.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center rounded-[var(--radius-pill)] border border-border-strong bg-background px-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent-text"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
              {profile.whatsappContacts.map((contact) => (
                <li key={contact.href}>
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={contact.label}
                    className="inline-flex min-h-10 items-center rounded-[var(--radius-pill)] border border-border-strong bg-background px-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent-text"
                  >
                    {siteConfig.whatsappLabel} · {contact.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.footerNote}</p>
          <a
            href="#main-content"
            className="inline-flex min-h-10 items-center text-accent-text hover:underline"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
