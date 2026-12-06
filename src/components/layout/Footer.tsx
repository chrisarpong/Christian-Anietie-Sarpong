import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-display font-semibold text-foreground">
            {profile.name}
          </p>
          <p className="font-mono text-xs">{profile.location}</p>
        </div>

        <nav aria-label={siteConfig.footerNavLabel}>
          <ul className="flex flex-wrap items-center gap-4">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-10 items-center transition-colors hover:text-accent-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {profile.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center transition-colors hover:text-accent-text"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
