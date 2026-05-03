import Image from "next/image";
import { Heart, Share2, Star } from "lucide-react";
import { getImageById, getShowcaseBySlug } from "@/lib/mock-data";
import { ButtonLink, PageShell, Panel } from "@/components/ui";

export default async function ShowcaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getShowcaseBySlug(slug);
  const image = getImageById(item.imageId);

  return (
    <PageShell>
      <div className="grid gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel className="overflow-hidden">
          <div className="relative aspect-[16/10]">
            <Image src={image.url} alt={item.title} fill className="object-cover" priority />
          </div>
        </Panel>
        <div>
          <h1 className="text-4xl font-bold text-[var(--ink)]">{item.title}</h1>
          <p className="mt-4 leading-7 text-[var(--muted)]">{item.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-[var(--teal-soft)] px-3 py-1 text-sm font-medium text-[var(--teal)]">
                {tag}
              </span>
            ))}
          </div>
          <Panel className="mt-8 p-5 shadow-none">
            <div className="text-sm font-semibold">Prompt</div>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {item.promptPublic ? image.prompt : "The creator chose to keep this prompt private."}
            </p>
            <dl className="mt-5 grid gap-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[var(--muted)]">Model</dt>
                <dd>{image.model}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--muted)]">Visibility</dt>
                <dd>{image.visibility}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--muted)]">Views</dt>
                <dd>{item.viewsCount}</dd>
              </div>
            </dl>
          </Panel>
          <div className="mt-6 flex gap-3">
            <ButtonLink href="/app/chat">
              <Star size={16} /> Remix in PatchMuse
            </ButtonLink>
            <ButtonLink href="/showcase" variant="secondary">
              <Heart size={16} /> {item.likesCount}
            </ButtonLink>
            <ButtonLink href="/showcase" variant="secondary">
              <Share2 size={16} /> Share
            </ButtonLink>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
