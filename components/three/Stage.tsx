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

let weak: boolean | undefined;

/** Devices that would struggle with live 3D get the flat artwork instead. */
function lowPowered() {
  return (weak ??= checkDevice());
}

function checkDevice() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData || (nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency || 8) <= 2) return true;
  // with this flag, no context means the browser would be rendering 3D in software
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return !gl;
}

/** Resolves once the page has loaded and the browser is idle, so 3D never competes with content. */
function pageSettled() {
  return new Promise<void>((resolve) => {
    const idle = () =>
      "requestIdleCallback" in window ? requestIdleCallback(() => resolve(), { timeout: 2000 }) : setTimeout(resolve, 200);
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  });
}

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
      if (lowPowered()) return setState("failed");
      await pageSettled();
      if (cancelled) return;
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
    kind === "network" || kind === "neural" || kind === "infrastructure" || kind === "security" || kind === "strategy" || kind === "coordination"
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
