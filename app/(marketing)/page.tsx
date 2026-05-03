import { HeroSection, PublicCta, ShowcaseStrip, WorkflowSection } from "@/components/public-sections";
import { PageShell } from "@/components/ui";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <WorkflowSection />
      <ShowcaseStrip />
      <PublicCta />
    </PageShell>
  );
}
