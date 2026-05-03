"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Panel } from "./ui";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [submitted, setSubmitted] = useState(false);
  const title = mode === "login" ? "Welcome back" : "Create your account";

  return (
    <Panel className="p-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
        This MVP uses a local demo session. Submit to continue into the product workspace.
      </p>
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        {mode === "signup" && (
          <label className="block text-sm font-medium">
            Name
            <input className="mt-2 h-11 w-full rounded-[7px] border border-[var(--line)] px-3" placeholder="Maya Chen" />
          </label>
        )}
        <label className="block text-sm font-medium">
          Email
          <input className="mt-2 h-11 w-full rounded-[7px] border border-[var(--line)] px-3" placeholder="maya@patchmuse.demo" />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input className="mt-2 h-11 w-full rounded-[7px] border border-[var(--line)] px-3" type="password" placeholder="••••••••" />
        </label>
        <Button className="w-full" type="submit">
          {mode === "login" ? "Login" : "Sign up"}
        </Button>
      </form>
      {submitted && (
        <div className="mt-4 rounded-[8px] bg-[var(--teal-soft)] p-3 text-sm text-[var(--teal)]">
          Demo session ready. <Link className="font-semibold underline" href="/app/chat">Open workspace</Link>
        </div>
      )}
      <p className="mt-5 text-center text-sm text-[var(--muted)]">
        {mode === "login" ? "No account?" : "Already have an account?"}{" "}
        <Link className="font-semibold text-[var(--teal)]" href={mode === "login" ? "/signup" : "/login"}>
          {mode === "login" ? "Sign up" : "Login"}
        </Link>
      </p>
    </Panel>
  );
}
