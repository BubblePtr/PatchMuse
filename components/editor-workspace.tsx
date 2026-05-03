"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, Brush, Eraser, MousePointer2, Redo2, RectangleHorizontal, Undo2, WandSparkles } from "lucide-react";
import { getImageById, images } from "@/lib/mock-data";
import type { AnnotationShape } from "@/lib/types";
import { Button } from "./ui";

type Tool = "brush" | "eraser" | "rect" | "move";

export function EditorWorkspace({ imageId }: { imageId: string }) {
  const image = getImageById(imageId);
  const [tool, setTool] = useState<Tool>("brush");
  const [annotations, setAnnotations] = useState<AnnotationShape[]>([
    {
      id: "ann_seed",
      type: "rect",
      label: "change sky",
      x: 16,
      y: 7,
      width: 65,
      height: 42,
      color: "#ef6f68",
    },
  ]);
  const [history, setHistory] = useState<AnnotationShape[][]>([]);
  const [strength, setStrength] = useState(70);
  const [preserve, setPreserve] = useState(true);
  const [prompt, setPrompt] = useState("Make the sky more dramatic with deeper clouds and stronger sunset colors.");
  const canvasRef = useRef<HTMLDivElement>(null);

  function addAnnotation(event: React.MouseEvent<HTMLDivElement>) {
    if (tool === "move") return;
    const bounds = canvasRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setHistory((items) => [...items, annotations]);
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    if (tool === "eraser") {
      setAnnotations((items) => items.slice(0, -1));
      return;
    }
    if (tool === "rect") {
      setAnnotations((items) => [
        ...items,
        { id: `ann_${Date.now()}`, type: "rect", label: "selected area", x: Math.max(2, x - 8), y: Math.max(2, y - 6), width: 16, height: 12, color: "#ef6f68" },
      ]);
      return;
    }
    setAnnotations((items) => [
      ...items,
      { id: `ann_${Date.now()}`, type: "brush", label: "brush mask", points: [[x, y]], color: "#ef6f68" },
    ]);
  }

  function undo() {
    const previous = history.at(-1);
    if (!previous) return;
    setAnnotations(previous);
    setHistory((items) => items.slice(0, -1));
  }

  return (
    <div
      className="grid h-[calc(100vh-7rem)] min-h-[720px] overflow-hidden rounded-[8px] border border-[var(--line)] bg-white shadow-[var(--shadow)]"
      style={{ gridTemplateColumns: "64px minmax(0, 1fr) 300px" }}
    >
      <aside className="border-r border-[var(--line)] p-2">
        <div className="space-y-2">
          {[
            ["brush", Brush],
            ["eraser", Eraser],
            ["rect", RectangleHorizontal],
            ["move", MousePointer2],
          ].map(([name, Icon]) => (
            <button
              key={String(name)}
              className={`grid h-12 w-full place-items-center rounded-[7px] text-xs ${tool === name ? "bg-[var(--teal-soft)] text-[var(--teal)]" : "text-[var(--muted)] hover:bg-[var(--soft)]"}`}
              onClick={() => setTool(name as Tool)}
              title={String(name)}
            >
              <Icon size={19} />
            </button>
          ))}
        </div>
        <div className="mt-6 space-y-2 border-t border-[var(--line)] pt-4">
          <button className="grid h-12 w-full place-items-center rounded-[7px] text-[var(--muted)] hover:bg-[var(--soft)]" onClick={undo} title="Undo">
            <Undo2 size={18} />
          </button>
          <button className="grid h-12 w-full place-items-center rounded-[7px] text-[var(--muted)] hover:bg-[var(--soft)]" title="Redo">
            <Redo2 size={18} />
          </button>
        </div>
      </aside>
      <section className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
          <Link href="/app/chat" className="flex items-center gap-2 text-sm text-[var(--muted)]">
            <ArrowLeft size={16} /> Back to chat
          </Link>
          <div className="text-sm text-[var(--muted)]">75%</div>
        </div>
        <div className="grid flex-1 place-items-center bg-[#f4f8f9] p-5">
          <div ref={canvasRef} onClick={addAnnotation} className="relative aspect-[16/10] w-full max-w-5xl cursor-crosshair overflow-hidden rounded-[8px] bg-white shadow-[var(--shadow)]">
            <Image src={image.url} alt={image.prompt} fill className="object-cover" priority />
            {annotations.map((annotation) =>
              annotation.type === "rect" ? (
                <div
                  key={annotation.id}
                  className="absolute rounded-[48%] border-2 border-dashed border-white bg-[var(--coral)]/25"
                  style={{ left: `${annotation.x}%`, top: `${annotation.y}%`, width: `${annotation.width}%`, height: `${annotation.height}%` }}
                />
              ) : (
                <div
                  key={annotation.id}
                  className="absolute size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--coral)]/35"
                  style={{ left: `${annotation.points[0][0]}%`, top: `${annotation.points[0][1]}%` }}
                />
              ),
            )}
          </div>
        </div>
      </section>
      <aside className="border-l border-[var(--line)] p-4">
        <h2 className="font-semibold">Edit instruction</h2>
        <textarea
          className="mt-3 h-28 w-full resize-none rounded-[8px] border border-[var(--line)] p-3 text-sm outline-none"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
        />
        <label className="mt-5 block text-sm font-semibold">
          Strength <span className="float-right text-[var(--muted)]">{strength}%</span>
          <input className="mt-3 w-full accent-[var(--teal)]" type="range" min="0" max="100" value={strength} onChange={(event) => setStrength(Number(event.target.value))} />
        </label>
        <label className="mt-5 flex items-center justify-between gap-4 text-sm font-semibold">
          <span>
            Preserve subject
            <span className="mt-1 block text-xs font-normal leading-5 text-[var(--muted)]">Keep the main subject and composition unchanged.</span>
          </span>
          <input type="checkbox" checked={preserve} onChange={(event) => setPreserve(event.target.checked)} className="size-5 accent-[var(--teal)]" />
        </label>
        <Button className="mt-6 w-full" onClick={() => setAnnotations((items) => [...items])}>
          <WandSparkles size={16} /> Generate edit
        </Button>
        <div className="mt-6 border-t border-[var(--line)] pt-5">
          <h3 className="text-sm font-semibold">Versions</h3>
        </div>
        <div className="mt-3 space-y-2">
          {["Original", "Edit 1", "Edit 2"].map((label, index) => (
            <div key={label} className={`flex items-center gap-3 rounded-[8px] border p-2 ${index === 1 ? "border-[var(--teal)]" : "border-[var(--line)]"}`}>
              <div className="relative h-11 w-16 overflow-hidden rounded-[6px]">
                <Image src={images[index].url} alt={label} fill className="object-cover" />
              </div>
              <span className="text-sm">{label}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
