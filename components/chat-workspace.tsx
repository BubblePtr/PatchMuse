"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Download,
  Edit,
  ImagePlus,
  MessageSquare,
  Plus,
  Send,
  Sparkles,
} from "lucide-react";
import { currentUser, images, projects, threads } from "@/lib/mock-data";
import { cn, formatCredits } from "@/lib/utils";
import type { ImageAsset, JobStatus, Thread } from "@/lib/types";
import { Button, ButtonLink } from "./ui";

type ChatMessage =
  | {
      id: string;
      role: "assistant";
      content: string;
      status?: JobStatus;
      images?: ImageAsset[];
    }
  | {
      id: string;
      role: "user";
      content: string;
    };

type ThreadListItem = Thread & { local?: boolean };

const threadImageCounts: Record<string, number> = {
  thread_coast_main: 4,
  thread_coast_variations: 7,
  thread_cabin_main: 3,
  thread_product_main: 5,
};

const seedMessages: ChatMessage[] = [
  {
    id: "assistant_welcome",
    role: "assistant",
    content: "Start with a prompt or continue from Explore.",
  },
  {
    id: "user_seed",
    role: "user",
    content: "A cinematic coastal city at sunset with reflective water.",
  },
  {
    id: "assistant_seed",
    role: "assistant",
    content: "Generated 2 images",
    status: "succeeded",
    images: images.slice(0, 2),
  },
  {
    id: "user_variation",
    role: "user",
    content: "Make the city feel more editorial and reduce the flying vehicles.",
  },
];

export function ChatWorkspace({ threadId }: { threadId?: string }) {
  const initialThread = threads.find((thread) => thread.id === threadId) ?? threads.find((thread) => thread.id === "thread_coast_variations") ?? threads[0];
  const [localThreads, setLocalThreads] = useState<ThreadListItem[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState(initialThread.projectId);
  const [activeThreadId, setActiveThreadId] = useState(initialThread.id);
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(initialThread.id === "thread_coast_main" ? seedMessages : []);
  const [status, setStatus] = useState<JobStatus | null>(null);
  const streamRef = useRef<HTMLDivElement>(null);

  const allThreads = useMemo<ThreadListItem[]>(() => [...localThreads, ...threads], [localThreads]);
  const activeThread = allThreads.find((thread) => thread.id === activeThreadId);
  const selectedProject = projects.find((project) => project.id === selectedProjectId) ?? projects[0];
  const projectThreads = allThreads.filter((thread) => thread.projectId === selectedProject.id);
  const isEmptyThread = messages.length === 0;

  const statusCopy = useMemo(() => {
    if (status === "pending") return "Queued";
    if (status === "running") return "Generating";
    return "Ready";
  }, [status]);

  useEffect(() => {
    streamRef.current?.scrollTo({ top: streamRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => {
    if (status === "pending") {
      const timer = window.setTimeout(() => setStatus("running"), 450);
      return () => window.clearTimeout(timer);
    }

    if (status === "running") {
      const timer = window.setTimeout(() => {
        const offset = messages.length % images.length;
        const resultImages = [images[offset % images.length], images[(offset + 1) % images.length]];

        setMessages((items) => [
          ...items.filter((item) => item.id !== "assistant_running"),
          {
            id: `assistant_result_${Date.now()}`,
            role: "assistant",
            content: "Generated 2 images",
            status: "succeeded",
            images: resultImages,
          },
        ]);
        setStatus("succeeded");
      }, 1000);
      return () => window.clearTimeout(timer);
    }
  }, [messages.length, status]);

  function submitPrompt() {
    const content = prompt.trim();
    if (!content || status === "pending" || status === "running") return;

    const now = Date.now();
    setMessages((items) => [
      ...items.filter((item) => item.id !== "assistant_running"),
      {
        id: `user_${now}`,
        role: "user",
        content,
      },
      {
        id: "assistant_running",
        role: "assistant",
        content: "Building a new image set from your prompt...",
        status: "pending",
      },
    ]);
    setPrompt("");
    setStatus("pending");
  }

  function selectThread(thread: ThreadListItem) {
    setSelectedProjectId(thread.projectId);
    setActiveThreadId(thread.id);
    setMessages(thread.id === "thread_coast_main" ? seedMessages : []);
    setPrompt("");
    setStatus(null);
  }

  function selectProject(projectId: string) {
    const nextThreads = allThreads.filter((thread) => thread.projectId === projectId);
    const nextThread = nextThreads[0];
    setSelectedProjectId(projectId);
    setActiveThreadId(nextThread?.id ?? `thread_local_${Date.now()}`);
    setMessages(nextThread?.id === "thread_coast_main" ? seedMessages : []);
    setPrompt("");
    setStatus(null);
  }

  function startNewThread(projectId = selectedProjectId) {
    const now = Date.now();
    const nextThread: ThreadListItem = {
      id: `thread_local_${now}`,
      projectId,
      userId: currentUser.id,
      title: "New thread",
      createdAt: "Just now",
      updatedAt: "Just now",
      local: true,
    };

    setLocalThreads((items) => [nextThread, ...items]);
    setSelectedProjectId(projectId);
    setActiveThreadId(nextThread.id);
    setMessages([]);
    setPrompt("");
    setStatus(null);
  }

  return (
    <div className="grid h-screen min-h-0 bg-[var(--background)] md:grid-cols-[286px_minmax(0,1fr)]">
      <ThreadList
        activeThreadId={activeThreadId}
        projectThreads={projectThreads}
        selectedProjectId={selectedProject.id}
        onNewThread={startNewThread}
        onSelectProject={selectProject}
        onSelectThread={selectThread}
      />

      <section className="flex min-w-0 flex-col">
        <header className="flex h-16 flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] bg-white px-10">
          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="max-w-56 truncate font-medium text-[var(--muted)]">{selectedProject.title}</span>
            <ChevronRight size={15} className="text-[var(--muted)]" />
            <span className="truncate font-semibold text-[var(--ink)]">{activeThread?.title ?? "New thread"}</span>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-sm text-[var(--muted)] sm:flex">
            <span className="size-2 rounded-full bg-[var(--teal)]" />
            {statusCopy} · {formatCredits(currentUser.credits)} credits
          </div>
        </header>

        {isEmptyThread ? (
          <div className="flex min-h-0 flex-1 items-center justify-center px-8 pb-24">
            <div className="w-full max-w-4xl text-center">
              <h2 className="text-2xl font-bold">What will you create?</h2>
              <div className="mt-10 text-left">
                <Composer prompt={prompt} status={status} onPromptChange={setPrompt} onSubmit={submitPrompt} />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div ref={streamRef} className="min-h-0 flex-1 overflow-y-auto px-8 py-4">
              <div className="mx-auto flex max-w-4xl flex-col gap-5">
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
              </div>
            </div>
            <div className="bg-[var(--background)] px-8 pb-6 pt-3">
              <Composer prompt={prompt} status={status} onPromptChange={setPrompt} onSubmit={submitPrompt} />
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function ThreadList({
  activeThreadId,
  projectThreads,
  selectedProjectId,
  onNewThread,
  onSelectProject,
  onSelectThread,
}: {
  activeThreadId: string;
  projectThreads: ThreadListItem[];
  selectedProjectId: string;
  onNewThread: (projectId?: string) => void;
  onSelectProject: (projectId: string) => void;
  onSelectThread: (thread: ThreadListItem) => void;
}) {
  const selectedProject = projects.find((project) => project.id === selectedProjectId) ?? projects[0];

  return (
    <aside className="hidden h-screen min-h-0 border-r border-[var(--line)] bg-white md:flex md:flex-col">
      <div className="border-b border-[var(--line)] px-4 py-4">
        <div className="mb-2 text-xs font-bold uppercase tracking-normal text-[var(--muted)]">Current project</div>
        <label className="flex min-h-16 items-center gap-3 rounded-[8px] border border-[var(--line)] bg-[var(--soft)] px-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-[7px] bg-[var(--teal-soft)] text-[var(--teal)]">
            <MessageSquare size={16} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{selectedProject.title}</span>
            <span className="mt-0.5 block truncate text-xs text-[var(--muted)]">
              {projectThreads.length} refs · Photorealistic
            </span>
          </span>
          <select
            aria-label="Select project"
            className="absolute h-16 w-[230px] cursor-pointer opacity-0"
            value={selectedProject.id}
            onChange={(event) => onSelectProject(event.target.value)}
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="text-[var(--muted)]" />
        </label>
      </div>

      <div className="flex items-center justify-between px-4 pt-5">
        <h2 className="text-xs font-bold uppercase tracking-normal text-[var(--muted)]">Threads</h2>
        <button
          className="inline-flex h-8 items-center gap-1 rounded-[7px] border border-[var(--teal)] px-3 text-sm font-semibold text-[var(--teal)] hover:bg-[var(--teal-soft)]"
          onClick={() => onNewThread(selectedProject.id)}
        >
          <Plus size={14} /> New
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-1">
          {projectThreads.map((thread) => (
            <button
              key={thread.id}
              className={cn(
                "flex w-full items-center gap-3 rounded-[8px] border-l-2 border-transparent px-3 py-3 text-left text-sm text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--ink)]",
                activeThreadId === thread.id &&
                  "border-[var(--teal)] bg-[var(--teal-soft)] font-semibold text-[var(--teal-dark)]",
              )}
              onClick={() => onSelectThread(thread)}
            >
              <MessageSquare size={17} />
              <span className="min-w-0 flex-1">
                <span className="block truncate">{thread.title}</span>
                <span className="mt-0.5 block text-xs font-normal text-[var(--muted)]">
                  {thread.id === activeThreadId ? "Just now" : "2 hours ago"}
                </span>
              </span>
              <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs font-normal text-[var(--muted)]">
                {threadImageCounts[thread.id] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

function Composer({
  prompt,
  status,
  onPromptChange,
  onSubmit,
}: {
  prompt: string;
  status: JobStatus | null;
  onPromptChange: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <div className="mx-auto max-w-4xl rounded-[8px] border border-[var(--line)] bg-white p-3 shadow-sm">
      <textarea
        className="h-20 w-full resize-none border-0 text-base outline-none placeholder:text-[var(--muted)]"
        placeholder="Describe the image you want to create..."
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            onSubmit();
          }
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3">
        <div className="flex flex-wrap gap-2">
          <button className="inline-flex h-9 items-center gap-2 rounded-full bg-[var(--soft)] px-4 text-sm font-semibold">
            <ImagePlus size={15} /> Reference
          </button>
          <select className="h-9 rounded-full bg-[var(--soft)] px-4 text-sm font-semibold outline-none">
            <option>Photorealistic</option>
            <option>Editorial</option>
            <option>Concept art</option>
          </select>
          <select className="h-9 rounded-full bg-[var(--soft)] px-4 text-sm font-semibold outline-none">
            <option>16:9</option>
            <option>1:1</option>
            <option>4:3</option>
          </select>
          <select className="h-9 rounded-full bg-[var(--soft)] px-4 text-sm font-semibold outline-none">
            <option>4 images</option>
            <option>2 images</option>
            <option>1 image</option>
          </select>
        </div>
        <Button disabled={!prompt.trim() || status === "pending" || status === "running"} onClick={onSubmit}>
          {status === "running" ? <Sparkles size={16} /> : <Send size={16} />} Generate
        </Button>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[76%] rounded-[8px] border border-[#c7ece8] bg-[var(--teal-soft)] px-4 py-3 text-sm leading-6 text-[var(--ink)]">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <div className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-[var(--teal-soft)] text-sm font-black italic text-[var(--teal)]">
        P
      </div>
      <div className="max-w-[88%] space-y-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold">PatchMuse</span>
          <span className="text-[var(--muted)]">Just now</span>
        </div>
        <div className="inline-flex rounded-[8px] border border-[var(--line)] bg-white px-4 py-3 text-sm leading-6 shadow-sm">
          <span>{message.content}</span>
          {message.status === "pending" && <span className="ml-2 text-[var(--muted)]">Queued</span>}
        </div>
        {message.images && <GeneratedImageSet images={message.images} />}
      </div>
    </div>
  );
}

function GeneratedImageSet({ images: resultImages }: { images: ImageAsset[] }) {
  return (
    <div className="rounded-[8px] border border-[var(--line)] bg-white p-3 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-2">
        {resultImages.map((image) => (
          <Link
            key={image.id}
            href={`/app/images/${image.id}`}
            className="group overflow-hidden rounded-[8px] border border-[var(--line)] bg-white"
          >
            <span className="relative block h-28 overflow-hidden">
              <Image src={image.url} alt={image.prompt} fill className="object-cover transition group-hover:scale-105" />
            </span>
            <span className="block p-3">
              <span className="line-clamp-1 block text-sm font-semibold">{image.prompt}</span>
              <span className="mt-1 block text-xs text-[var(--muted)]">{image.model}</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <ButtonLink href={`/app/edit/${resultImages[0]?.id ?? "img_coast"}`} className="h-9 px-3">
          <Edit size={15} /> Edit selected
        </ButtonLink>
        <ButtonLink href={resultImages[0]?.url ?? "/app/images"} variant="secondary" className="h-9 px-3">
          <Download size={15} /> Download
        </ButtonLink>
      </div>
    </div>
  );
}
