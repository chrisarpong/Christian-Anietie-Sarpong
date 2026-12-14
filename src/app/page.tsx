import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsStrip } from "@/components/home/HighlightsStrip";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: profile.title,
  description: siteConfig.siteDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      <FeaturedProjectsSection />
    </>
  );
}
