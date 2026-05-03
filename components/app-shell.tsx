"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  Compass,
  FolderKanban,
  ImageIcon,
  MessageSquare,
  Settings,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { currentUser } from "@/lib/mock-data";
import { cn, formatCredits } from "@/lib/utils";

const appNav = [
  { href: "/app", label: "Explore", icon: Compass },
  { href: "/app/chat", label: "Chat", icon: MessageSquare },
  { href: "/app/images", label: "Images", icon: ImageIcon },
  { href: "/app/projects", label: "Projects", icon: FolderKanban },
];

const accountNav = [
  { href: "/app/billing", label: "Billing", icon: Wallet },
  { href: "/app/settings", label: "Settings", icon: Settings },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const isChat = pathname.startsWith("/app/chat");

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="app-shell-grid min-h-screen">
        <aside className="sticky top-0 flex h-screen flex-col border-r border-[var(--line)] bg-white px-3 py-4">
          <div className="flex justify-center">
            <Link href="/app" className="flex flex-col items-center gap-1 text-[var(--ink)]">
              <span className="grid size-8 place-items-center rounded-[6px] bg-[var(--teal)] text-lg font-black italic text-white">
                P
              </span>
              <span className="text-[10px] font-semibold leading-tight">PatchMuse</span>
            </Link>
          </div>
          <nav className="mt-9 space-y-2">
            {appNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                aria-label={item.label}
                className={cn(
                  "mx-auto flex h-14 w-16 flex-col items-center justify-center gap-1 rounded-[8px] text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--ink)]",
                  (item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href)) &&
                    "bg-[var(--teal-soft)] text-[var(--ink)]",
                )}
              >
                <item.icon size={19} />
                <span className="text-[10px] font-medium leading-none">{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3">
            <Link
              href="/app/billing"
              className="flex flex-col items-center justify-center rounded-[8px] border border-[var(--line)] bg-white p-2 text-[var(--teal)] shadow-sm"
              aria-label={`${formatCredits(currentUser.credits)} credits left`}
              title={`${formatCredits(currentUser.credits)} credits left`}
            >
              <Sparkles size={15} />
              <span className="mt-1 text-[10px] font-semibold">{formatCredits(currentUser.credits)}</span>
              <span className="text-[10px] font-medium text-[var(--muted)]">Credits</span>
            </Link>
            <div className="relative">
              {accountMenuOpen && (
                <div className="absolute bottom-14 left-0 z-30 w-56 rounded-[8px] border border-[var(--line)] bg-white p-2 shadow-[var(--shadow)]">
                  {accountNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setAccountMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-[7px] px-3 py-2.5 text-sm font-medium text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--ink)]",
                        (item.href === "/admin" ? pathname.startsWith("/admin") : pathname.startsWith(item.href)) &&
                          "bg-[var(--teal-soft)] text-[var(--ink)]",
                      )}
                    >
                      <item.icon size={16} />
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-[8px] p-2 text-left hover:bg-[var(--soft)] md:justify-start"
                aria-expanded={accountMenuOpen}
                aria-label="Open account menu"
                onClick={() => setAccountMenuOpen((open) => !open)}
              >
                <span className="grid size-10 place-items-center rounded-full bg-[var(--ink)] text-sm font-semibold text-white">
                  {currentUser.avatarUrl}
                </span>
                <ChevronDown
                  size={16}
                  className={cn("absolute -right-1 bottom-1 rounded-full bg-white text-[var(--muted)] transition", accountMenuOpen && "rotate-180")}
                />
              </button>
            </div>
          </div>
        </aside>
        <main className={cn("min-w-0", isChat ? "p-0" : "p-4 md:p-6 lg:p-8")}>{children}</main>
      </div>
    </div>
  );
}
