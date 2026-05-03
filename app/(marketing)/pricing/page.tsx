import { PricingCards, PublicCta } from "@/components/public-sections";
import { PageShell } from "@/components/ui";

export default function PricingPage() {
  return (
    <PageShell>
      <section className="py-14">
        <h1 className="max-w-2xl text-5xl font-bold leading-tight text-[var(--ink)]">
          Credits for every creative workflow.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          Start free, then scale generation and precise image edits with monthly credits.
        </p>
      </section>
      <PricingCards />
      <div className="h-16" />
      <PublicCta />
    </PageShell>
  );
}
