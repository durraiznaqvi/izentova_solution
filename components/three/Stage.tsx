"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SolutionGlyph from "@/components/ui/SolutionGlyph";
import type { Solution } from "@/data/solutions";
import type { View, ViewOptions } from "./engine";

type Props = {
  kind: ViewOptions["kind"];
  order?: Solution["visual"][];
  label: string;
  className?: string;
  active?: number;
  /** Shown if 3D cannot run on this device. */
  fallback?: ReactNode;
  /** HTML labels positioned over the scene, one per discipline. */
  labels?: ReactNode[];
  onHover?: (i: number) => void;
  onSelect?: (i: number) => void;
};

/** A lazily loaded 3D view. The engine is only downloaded once one is near the screen. */
export default function Stage({ kind, order, label, className = "", active = -1, fallback, labels, onHover, onSelect }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tags = useRef<(HTMLDivElement | null)[]>([]);
  const view = useRef<View | null>(null);
  const activeRef = useRef(active);
  const handlers = useRef({ onHover, onSelect });
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const orderKey = order?.join();

  useEffect(() => {
    handlers.current = { onHover, onSelect };
  });

  useEffect(() => {
    activeRef.current = active;
    view.current?.setActive(active);
  }, [active]);

  useEffect(() => {
    const el = host.current!;
    let cancelled = false;
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      try {
        const { createView } = await import("./engine");
        if (cancelled) return;
        view.current = createView({
          canvas: canvas.current!,
          kind,
          order: orderKey?.split(",") as Solution["visual"][] | undefined,
          pointerArea: el.closest<HTMLElement>("[data-tilt]") ?? el,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReady: () => setState("ready"),
          onLost: () => setState("failed"),
          onHover: (i) => handlers.current.onHover?.(i),
          onSelect: (i) => handlers.current.onSelect?.(i),
          onLabels: (points) =>
            points.forEach((p, i) => {
              const tag = tags.current[i];
              if (tag) {
                tag.style.left = `${p.x * 100}%`;
                tag.style.top = `${p.y * 100}%`;
              }
            }),
        });
        view.current.setActive(activeRef.current);
      } catch (error) {
        console.warn("3D view unavailable", error);
        setState("failed");
      }
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      view.current?.destroy();
      view.current = null;
    };
  }, [kind, orderKey]);

  // service models can show their icon while loading; artwork has its own fallback
  const glyph =
    kind === "network" || kind === "neural" || kind === "infrastructure" || kind === "security" || kind === "strategy"
      ? kind
      : null;

  return (
    <div ref={host} className={`stage ${className}`} data-state={state}>
      <canvas ref={canvas} role="img" aria-label={label} hidden={state === "failed"} />
      {state === "failed" &&
        (fallback ?? (glyph ? <SolutionGlyph type={glyph} className="stage-glyph" /> : null))}
      {state === "loading" && glyph && <SolutionGlyph type={glyph} className="stage-glyph opacity-30" />}
      {state === "ready" || state === "loading"
        ? labels?.map((node, i) => (
            <div
              key={i}
              ref={(n) => { tags.current[i] = n; }}
              className="stage-tag"
              style={{ visibility: state === "ready" ? "visible" : "hidden" }}
            >
              {node}
            </div>
          ))
        : null}
    </div>
  );
}
