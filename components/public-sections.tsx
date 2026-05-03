import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Brush, Check, Download, Heart, MessageSquare, Sparkles } from "lucide-react";
import { images, plans, showcaseItems } from "@/lib/mock-data";
import { ButtonLink, Panel } from "./ui";

export function HeroSection() {
  return (
    <section className="grid min-h-[680px] items-center gap-10 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:py-12">
      <div>
        <h1 className="max-w-xl text-5xl font-bold leading-[1.05] tracking-normal text-[var(--ink)] sm:text-6xl lg:text-7xl">
          Create and refine images through conversation.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-[var(--muted)]">
          PatchMuse lets you generate images with AI, mark the areas you want to change, and refine
          every detail through simple prompts.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/app/chat">
            Start creating <ArrowRight size={16} />
          </ButtonLink>
          <ButtonLink href="/showcase" variant="secondary">
            View showcase
          </ButtonLink>
        </div>
      </div>
      <HeroPreview />
    </section>
  );
}

function HeroPreview() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel className="p-4">
        <div className="mb-3 text-center text-sm font-semibold">Chat to generate</div>
        <div className="mb-4 rounded-[8px] border border-[var(--line)] bg-[var(--soft)] p-3 text-sm">
          A futuristic coastal city at sunset, ultra detailed.
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[8px]">
          <Image src={images[0].url} alt="Generated futuristic coastal city" fill className="object-cover" priority />
        </div>
        <div className="mt-4 rounded-[8px] border border-[var(--line)] bg-white p-3 text-sm text-[var(--muted)]">
          Make the sky more dramatic and add flying vehicles.
        </div>
      </Panel>
      <Panel className="p-4">
        <div className="mb-3 text-center text-sm font-semibold">Mark to refine</div>
        <div className="relative aspect-[3/4] overflow-hidden rounded-[8px]">
          <Image src={images[0].url} alt="Annotated edit region" fill className="object-cover" />
          <div className="absolute left-[18%] top-[10%] h-[42%] w-[65%] rounded-[45%] border-2 border-dashed border-white bg-[var(--coral)]/25" />
          <div className="absolute bottom-[26%] right-[18%] size-11 rounded-full border-2 border-white bg-[var(--coral)]/30" />
        </div>
      </Panel>
    </div>
  );
}

export function WorkflowSection() {
  const items = [
    { icon: MessageSquare, title: "Chat to create", body: "Describe what you want. Get useful results fast." },
    { icon: Brush, title: "Mark precisely", body: "Brush or box the exact area you want to change." },
    { icon: Sparkles, title: "Refine iteratively", body: "Use simple prompts to perfect every detail." },
  ];
  return (
    <section id="product" className="rounded-[8px] border border-[var(--line)] bg-white px-6 py-9 shadow-[var(--shadow)]">
      <h2 className="text-center text-2xl font-bold text-[var(--ink)]">From idea to final image, in one flow</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="flex gap-4 border-[var(--line)] md:border-r md:last:border-r-0">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--teal-soft)] text-[var(--teal)]">
              <item.icon size={20} />
            </span>
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 max-w-xs text-sm leading-6 text-[var(--muted)]">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ShowcaseStrip({ limit = 5 }: { limit?: number }) {
  return (
    <section className="py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[var(--ink)]">Showcase</h2>
          <p className="mt-2 text-[var(--muted)]">Public work made and refined in PatchMuse.</p>
        </div>
        <Link href="/showcase" className="text-sm font-semibold text-[var(--teal)]">
          View all showcase →
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {showcaseItems.slice(0, limit).map((item) => {
          const image = images.find((entry) => entry.id === item.imageId) ?? images[0];
          return (
            <Link key={item.id} href={`/showcase/${item.slug}`} className="group">
              <Panel className="overflow-hidden shadow-none transition group-hover:-translate-y-1 group-hover:shadow-[var(--shadow)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={image.url} alt={item.title} fill className="object-cover transition group-hover:scale-105" />
                </div>
                <div className="p-3">
                  <div className="font-semibold">{item.title}</div>
                  <div className="mt-1 flex items-center justify-between text-xs text-[var(--muted)]">
                    <span>by @{usersName(item.userId)}</span>
                    <span className="flex items-center gap-1">
                      <Heart size={13} /> {item.likesCount}
                    </span>
                  </div>
                </div>
              </Panel>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function usersName(userId: string) {
  return userId === "usr_002" ? "studio.lume" : userId === "usr_003" ? "pixel.pioneer" : "maya";
}

export function PricingCards() {
  return (
    <section className="grid gap-4 lg:grid-cols-4">
      {plans.map((plan) => (
        <Panel
          key={plan.name}
          className={`relative p-6 shadow-none ${plan.featured ? "border-[var(--teal)] shadow-[var(--shadow)]" : ""}`}
        >
          {plan.featured && (
            <span className="absolute right-4 top-0 -translate-y-1/2 rounded-full bg-[var(--teal)] px-3 py-1 text-xs font-semibold text-white">
              Most popular
            </span>
          )}
          <h3 className="text-xl font-bold">{plan.name}</h3>
          <div className="mt-4 flex items-end gap-1">
            <span className="text-4xl font-bold">{plan.price}</span>
            <span className="pb-1 text-sm text-[var(--muted)]">/month</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{plan.credits}</p>
          <ul className="mt-6 space-y-3 text-sm text-[var(--muted)]">
            {["Standard models", "Private image history", "Showcase publishing", "Priority support"].map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Check size={15} className="text-[var(--teal)]" /> {feature}
              </li>
            ))}
          </ul>
          <ButtonLink href="/signup" variant={plan.featured ? "primary" : "secondary"} className="mt-7 w-full">
            {plan.cta}
          </ButtonLink>
        </Panel>
      ))}
    </section>
  );
}

export function PublicCta() {
  return (
    <section className="mb-12 rounded-[8px] bg-[var(--ink)] px-6 py-12 text-center text-white">
      <h2 className="text-3xl font-bold">Generate, mark, and refine images with AI.</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/70">
        Move from first prompt to precise edits without switching tools or losing version history.
      </p>
      <div className="mt-7 flex justify-center">
        <ButtonLink href="/app/chat">
          Start creating <Download size={15} />
        </ButtonLink>
      </div>
    </section>
  );
}
