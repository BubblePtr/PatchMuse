import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Logo({ compact = false, href = "/" }: { compact?: boolean; href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-semibold text-[var(--ink)]">
      <span className="grid size-8 place-items-center rounded-[6px] bg-[var(--teal)] text-lg font-black italic text-white">
        P
      </span>
      {!compact && <span>PatchMuse</span>}
    </Link>
  );
}

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <Link
      className={cn(
        "focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-[7px] px-4 text-sm font-semibold transition",
        variant === "primary" &&
          "bg-[var(--teal)] text-white shadow-sm hover:bg-[var(--teal-dark)]",
        variant === "secondary" &&
          "border border-[var(--line)] bg-white text-[var(--ink)] hover:border-slate-300",
        variant === "ghost" && "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--ink)]",
        className,
      )}
      {...props}
    />
  );
}

export function Button({
  className,
  variant = "primary",
  ...props
}: ComponentProps<"button"> & { variant?: "primary" | "secondary" | "ghost" }) {
  return (
    <button
      className={cn(
        "focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-[7px] px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" &&
          "bg-[var(--teal)] text-white shadow-sm hover:bg-[var(--teal-dark)]",
        variant === "secondary" &&
          "border border-[var(--line)] bg-white text-[var(--ink)] hover:border-slate-300",
        variant === "ghost" && "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--ink)]",
        className,
      )}
      {...props}
    />
  );
}

export function Panel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-[8px] border border-[var(--line)] bg-white shadow-[var(--shadow)]", className)}
      {...props}
    />
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>;
}

export function StatusDot({ status }: { status: string }) {
  const color =
    status === "succeeded" || status === "approved" || status === "passed"
      ? "bg-emerald-500"
      : status === "running" || status === "pending"
        ? "bg-amber-500"
        : "bg-rose-500";
  return <span className={cn("inline-block size-2 rounded-full", color)} />;
}
