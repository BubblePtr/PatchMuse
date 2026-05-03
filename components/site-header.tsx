import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { ButtonLink, Logo } from "./ui";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-white/88 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-[var(--muted)] md:flex">
          <Link className="flex items-center gap-1 text-[var(--ink)]" href="/#product">
            Product <ChevronDown size={14} />
          </Link>
          <Link href="/showcase">Showcase</Link>
          <Link href="/pricing">Pricing</Link>
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/login" variant="secondary" className="hidden sm:inline-flex">
            Login
          </ButtonLink>
          <ButtonLink href="/app/chat">Start creating</ButtonLink>
        </div>
      </div>
    </header>
  );
}
