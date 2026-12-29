"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SolutionGlyph from "@/components/ui/SolutionGlyph";
import type { View, ViewOptions } from "./engine";

type Props = {
  kind: ViewOptions["kind"];
  label: string;
  className?: string;
  /** Shown if 3D cannot run on this device. */
  fallback?: ReactNode;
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
export default function Stage({ kind, label, className = "", fallback }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const el = host.current!;
    let cancelled = false;
    let view: View | null = null;
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (lowPowered()) return setState("failed");
      await pageSettled();
      if (cancelled) return;
      try {
        const { createView } = await import("./engine");
        if (cancelled) return;
        view = createView({
          canvas: canvas.current!,
          kind,
          pointerArea: el.closest<HTMLElement>("[data-tilt]") ?? el,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReady: () => setState("ready"),
          onLost: () => setState("failed"),
        });
      } catch (error) {
        console.warn("3D view unavailable", error);
        setState("failed");
      }
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      view?.destroy();
    };
  }, [kind]);

  // service models can show their icon while loading; artwork has its own fallback
  const glyph = kind === "net-map" ? null : kind === "neural" ? "software" : kind;

  return (
    <div ref={host} className={`stage ${className}`} data-state={state}>
      <canvas ref={canvas} role="img" aria-label={label} hidden={state === "failed"} />
      {state === "failed" && (fallback ?? (glyph ? <SolutionGlyph type={glyph} className="stage-glyph" /> : null))}
      {state === "loading" && glyph && <SolutionGlyph type={glyph} className="stage-glyph opacity-30" />}
    </div>
  );
}
