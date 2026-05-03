import { ShowcaseStrip } from "@/components/public-sections";
import { PageShell } from "@/components/ui";

export default function ShowcasePage() {
  return (
    <PageShell>
      <section className="py-14">
        <h1 className="text-5xl font-bold text-[var(--ink)]">Showcase</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          Browse images generated, marked, and refined by PatchMuse creators.
        </p>
      </section>
      <ShowcaseStrip limit={5} />
    </PageShell>
  );
}
