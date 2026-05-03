import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Folder, Heart, ImagePlus, Search, Send, SlidersHorizontal, Sparkles } from "lucide-react";
import { creditTransactions, currentUser, getImageById, images, projects, showcaseItems, threads } from "@/lib/mock-data";
import { ButtonLink, Panel } from "./ui";

export function DashboardPageContent() {
  return (
    <div className="mx-auto max-w-7xl">
      <section className="pt-12 text-center">
        <h1 className="text-5xl font-bold text-[var(--ink)]">What will you create?</h1>
        <Panel className="mx-auto mt-9 max-w-4xl p-4 text-left shadow-none">
          <textarea
            className="h-20 w-full resize-none border-0 text-lg outline-none"
            placeholder="Generate new or upload & edit..."
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
            <div className="flex flex-wrap gap-2">
              <button className="inline-flex h-9 items-center gap-2 rounded-full bg-[var(--soft)] px-4 text-sm font-semibold">
                <ImagePlus size={15} /> Upload
              </button>
              <button className="inline-flex h-9 items-center gap-2 rounded-full bg-[var(--soft)] px-4 text-sm font-semibold">
                <Sparkles size={15} /> Auto
              </button>
              <button className="inline-flex h-9 items-center gap-2 rounded-full bg-[var(--soft)] px-4 text-sm font-semibold">
                <SlidersHorizontal size={15} /> 4 · 16:9
              </button>
            </div>
            <ButtonLink href="/app/chat" className="size-11 rounded-full px-0">
              <Send size={18} />
            </ButtonLink>
          </div>
        </Panel>
      </section>

      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent projects</h2>
          <ButtonLink href="/app/projects" variant="ghost" className="h-9">
            View all <ArrowRight size={14} />
          </ButtonLink>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((project) => {
            const image = getImageById(project.coverImageId);
            const latestThread = threads.find((thread) => thread.projectId === project.id);
            return (
              <Link key={project.id} href={`/app/chat/${latestThread?.id ?? ""}`}>
                <Panel className="overflow-hidden shadow-none transition hover:-translate-y-0.5 hover:shadow-[var(--shadow)]">
                  <div className="relative aspect-[16/9]">
                    <Image src={image.url} alt={project.title} fill className="object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="font-semibold">{project.title}</div>
                    <div className="mt-1 text-sm text-[var(--muted)]">Updated {project.updatedAt}</div>
                  </div>
                </Panel>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {["Explore", "Following", "Top"].map((tab, index) => (
              <button
                key={tab}
                className={`h-9 rounded-full px-4 text-sm font-semibold ${
                  index === 0 ? "bg-[var(--soft)] text-[var(--ink)]" : "text-[var(--muted)]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <label className="flex h-10 min-w-72 items-center gap-2 rounded-[8px] border border-[var(--line)] bg-white px-3 text-sm text-[var(--muted)]">
            <Search size={16} />
            <input className="min-w-0 flex-1 border-0 outline-none" placeholder="Search community images" />
          </label>
        </div>
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3 2xl:columns-4">
          {showcaseItems.concat(showcaseItems).map((item, index) => {
            const image = getImageById(item.imageId);
            return (
              <Link
                key={`${item.id}-${index}`}
                href={`/showcase/${item.slug}`}
                className="mb-4 block break-inside-avoid overflow-hidden rounded-[8px] border border-[var(--line)] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-[var(--shadow)]"
              >
                <div className={`relative ${index % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                  <Image src={image.url} alt={item.title} fill className="object-cover" />
                </div>
                <div className="flex items-center justify-between p-3 text-sm">
                  <span className="font-semibold">{item.title}</span>
                  <span className="inline-flex items-center gap-1 text-[var(--muted)]">
                    {item.likesCount} <Heart size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ImagesPageContent() {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Image library</h1>
          <p className="mt-2 text-[var(--muted)]">Generated, uploaded, and edited assets.</p>
        </div>
        <ButtonLink href="/app/chat">Generate image</ButtonLink>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {images.map((image) => (
          <Panel key={image.id} className="overflow-hidden shadow-none">
            <Link href={`/app/images/${image.id}`} className="relative block aspect-[4/3]">
              <Image src={image.url} alt={image.prompt} fill className="object-cover" />
            </Link>
            <div className="p-4">
              <div className="line-clamp-1 font-semibold">{image.prompt}</div>
              <div className="mt-2 flex items-center justify-between text-sm text-[var(--muted)]">
                <span>{image.type} · {image.visibility}</span>
                <span className="flex items-center gap-1">{image.favorite ? <Heart size={14} fill="currentColor" /> : <Heart size={14} />} Favorite</span>
              </div>
              <div className="mt-4 flex gap-2">
                <ButtonLink href={`/app/edit/${image.id}`} className="h-9 px-3">Edit</ButtonLink>
                <ButtonLink href={`/app/images/${image.id}`} variant="secondary" className="h-9 px-3">View</ButtonLink>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}

export function ImageDetailContent({ imageId }: { imageId: string }) {
  const image = getImageById(imageId);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <Panel className="overflow-hidden">
        <div className="relative aspect-[16/10]">
          <Image src={image.url} alt={image.prompt} fill className="object-cover" priority />
        </div>
      </Panel>
      <div>
        <h1 className="text-3xl font-bold">Image details</h1>
        <Panel className="mt-5 p-5 shadow-none">
          <dl className="space-y-4 text-sm">
            {[
              ["Prompt", image.prompt],
              ["Model", image.model],
              ["Type", image.type],
              ["Visibility", image.visibility],
              ["Created", image.createdAt],
              ["Size", `${image.width} × ${image.height}`],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[var(--muted)]">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <ButtonLink href={`/app/edit/${image.id}`}>Edit</ButtonLink>
          <ButtonLink href="/showcase" variant="secondary">Publish</ButtonLink>
          <ButtonLink href={image.url} variant="secondary">
            <Download size={15} /> Download
          </ButtonLink>
          <ButtonLink href="/app/chat" variant="secondary">Regenerate</ButtonLink>
        </div>
      </div>
    </div>
  );
}

export function ProjectsPageContent() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Projects</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {projects.map((project) => {
          const projectThreads = threads.filter((thread) => thread.projectId === project.id);
          const latestThread = projectThreads[0];
          return (
          <Panel key={project.id} className="p-5 shadow-none">
            <Folder className="text-[var(--teal)]" />
            <h2 className="mt-5 font-semibold">{project.title}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{project.description}</p>
            <p className="mt-2 text-xs text-[var(--muted)]">
              {projectThreads.length} threads · Updated {project.updatedAt}
            </p>
            <ButtonLink href={`/app/chat/${latestThread?.id ?? ""}`} variant="secondary" className="mt-5 h-9">
              Open latest thread <ArrowRight size={14} />
            </ButtonLink>
          </Panel>
          );
        })}
      </div>
    </div>
  );
}

export function BillingPageContent() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <Panel className="p-6">
        <h1 className="text-3xl font-bold">{currentUser.credits}</h1>
        <p className="mt-2 text-[var(--muted)]">Available credits</p>
        <ButtonLink href="/pricing" className="mt-6">Buy credits</ButtonLink>
      </Panel>
      <Panel className="p-6">
        <h2 className="text-lg font-semibold">Credit transactions</h2>
        <div className="mt-4 space-y-3">
          {creditTransactions.map((txn) => (
            <div key={txn.id} className="flex items-center justify-between rounded-[8px] border border-[var(--line)] p-3 text-sm">
              <div>
                <div className="font-medium">{txn.reason}</div>
                <div className="text-xs text-[var(--muted)]">{txn.type} · {txn.createdAt}</div>
              </div>
              <div className={txn.amount > 0 ? "text-emerald-600" : "text-rose-600"}>{txn.amount}</div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

export function SettingsPageContent() {
  return (
    <Panel className="max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      <div className="mt-6 space-y-4">
        {[
          ["Name", currentUser.name],
          ["Email", currentUser.email],
          ["Role", currentUser.role],
        ].map(([label, value]) => (
          <label key={label} className="block text-sm font-medium">
            {label}
            <input className="mt-2 h-11 w-full rounded-[7px] border border-[var(--line)] px-3" defaultValue={value} />
          </label>
        ))}
      </div>
    </Panel>
  );
}
