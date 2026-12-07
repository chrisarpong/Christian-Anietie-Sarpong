import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: siteConfig.contactPage.title,
  description: siteConfig.contactPage.description,
  path: "/contact",
});

export default function ContactPage() {
  const { contactPage } = siteConfig;

  return (
    <Container as="section" className="space-y-12 py-[var(--space-section)]">
      <Reveal>
        <SectionHeading
          as="h1"
          eyebrow={contactPage.eyebrow}
          title={contactPage.title}
          description={contactPage.description}
        />
      </Reveal>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <Card>
            <CardHeader>
              <CardTitle as="h2">{contactPage.directChannelsLabel}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 text-sm">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {contactPage.emailLabel}
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 inline-flex min-h-10 items-center font-medium text-accent-text underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                >
                  {profile.email}
                </a>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {contactPage.locationLabel}
                </p>
                <p className="mt-1 text-foreground">{profile.location}</p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  {contactPage.socialLabel}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {profile.socials.map((social) => (
                    <Button
                      key={social.href}
                      href={social.href}
                      external
                      variant="secondary"
                      size="sm"
                    >
                      {social.label}
                    </Button>
                  ))}
                  {profile.whatsappContacts.map((contact) => (
                    <Button
                      key={contact.href}
                      href={contact.href}
                      external
                      variant="secondary"
                      size="sm"
                    >
                      {contact.label}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <ContactForm />
        </Reveal>
      </div>
    </Container>
  );
}
