"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, RefreshCw, ShieldCheck, Users } from "lucide-react";
import { jobs, moderationResults, showcaseItems, users } from "@/lib/mock-data";
import type { GenerationJob, ModerationResult, ShowcaseItem, User } from "@/lib/types";
import { Button, ButtonLink, Panel, StatusDot } from "./ui";
import type { LucideIcon } from "lucide-react";

export function AdminHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Admin</h1>
      <p className="mt-2 text-[var(--muted)]">Review users, jobs, showcase submissions, and moderation results.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {([
          ["Users", users.length, Users, "/admin/users"],
          ["Jobs", jobs.length, RefreshCw, "/admin/jobs"],
          ["Showcase", showcaseItems.length, CheckCircle2, "/admin/showcase"],
          ["Moderation", moderationResults.length, ShieldCheck, "/admin/moderation"],
        ] satisfies [string, number, LucideIcon, string][]).map(([label, value, Icon, href]) => (
          <Link key={String(label)} href={String(href)}>
            <Panel className="p-5 shadow-none transition hover:-translate-y-1 hover:shadow-[var(--shadow)]">
              <Icon className="text-[var(--teal)]" size={22} />
              <div className="mt-5 text-3xl font-bold">{value}</div>
              <div className="mt-1 text-sm text-[var(--muted)]">{label}</div>
            </Panel>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function UsersAdmin() {
  const [rows, setRows] = useState<User[]>(users);
  return (
    <AdminTable title="Users" actions={<Button onClick={() => setRows((items) => [...items].reverse())}>Sort</Button>}>
      <thead>
        <tr>
          {["User", "Email", "Role", "Credits", "Action"].map((head) => <Th key={head}>{head}</Th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((user) => (
          <tr key={user.id} className="border-t border-[var(--line)]">
            <Td>{user.name}</Td>
            <Td>{user.email}</Td>
            <Td>{user.role}</Td>
            <Td>{user.credits}</Td>
            <Td><Button variant="secondary" className="h-8 px-3">Adjust</Button></Td>
          </tr>
        ))}
      </tbody>
    </AdminTable>
  );
}

export function JobsAdmin() {
  const [rows, setRows] = useState<GenerationJob[]>(jobs);
  return (
    <AdminTable title="Jobs" actions={<Button onClick={() => setRows((items) => items.map((job) => job.status === "failed" ? { ...job, status: "pending", errorMessage: undefined } : job))}>Retry failed</Button>}>
      <thead>
        <tr>
          {["Status", "Type", "Prompt", "Cost", "Model"].map((head) => <Th key={head}>{head}</Th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((job) => (
          <tr key={job.id} className="border-t border-[var(--line)]">
            <Td><span className="inline-flex items-center gap-2"><StatusDot status={job.status} /> {job.status}</span></Td>
            <Td>{job.type}</Td>
            <Td>{job.prompt}</Td>
            <Td>{job.creditCost}</Td>
            <Td>{job.model}</Td>
          </tr>
        ))}
      </tbody>
    </AdminTable>
  );
}

export function ShowcaseAdmin() {
  const [rows, setRows] = useState<ShowcaseItem[]>(showcaseItems);
  return (
    <AdminTable title="Showcase review" actions={<ButtonLink href="/showcase">Public view</ButtonLink>}>
      <thead>
        <tr>
          {["Title", "Status", "Likes", "Views", "Action"].map((head) => <Th key={head}>{head}</Th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((item) => (
          <tr key={item.id} className="border-t border-[var(--line)]">
            <Td>{item.title}</Td>
            <Td><span className="inline-flex items-center gap-2"><StatusDot status={item.status} /> {item.status}</span></Td>
            <Td>{item.likesCount}</Td>
            <Td>{item.viewsCount}</Td>
            <Td>
              <Button variant="secondary" className="h-8 px-3" onClick={() => setRows((items) => items.map((row) => row.id === item.id ? { ...row, status: row.status === "removed" ? "approved" : "removed" } : row))}>
                {item.status === "removed" ? "Restore" : "Remove"}
              </Button>
            </Td>
          </tr>
        ))}
      </tbody>
    </AdminTable>
  );
}

export function ModerationAdmin() {
  const [rows, setRows] = useState<ModerationResult[]>(moderationResults);
  return (
    <AdminTable title="Moderation" actions={<Button onClick={() => setRows((items) => items.map((item) => item.status === "flagged" ? { ...item, status: "passed" } : item))}>Resolve flagged</Button>}>
      <thead>
        <tr>
          {["Status", "Target", "Categories", "Created", "Action"].map((head) => <Th key={head}>{head}</Th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((item) => (
          <tr key={item.id} className="border-t border-[var(--line)]">
            <Td><span className="inline-flex items-center gap-2"><StatusDot status={item.status} /> {item.status}</span></Td>
            <Td>{item.targetType} · {item.targetId}</Td>
            <Td>{item.categories.length ? item.categories.join(", ") : "none"}</Td>
            <Td>{item.createdAt}</Td>
            <Td><AlertTriangle size={16} className="text-[var(--coral)]" /></Td>
          </tr>
        ))}
      </tbody>
    </AdminTable>
  );
}

function AdminTable({ title, actions, children }: { title: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Panel className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--line)] p-5">
        <h1 className="text-2xl font-bold">{title}</h1>
        {actions}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">{children}</table>
      </div>
    </Panel>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-3 text-xs font-semibold uppercase tracking-normal text-[var(--muted)]">{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-5 py-4 align-top">{children}</td>;
}
