"use client";

import type { PointerEvent, ReactNode } from "react";

/** Leans the card a few degrees toward a mouse pointer. Touch and reduced motion are left still. */
export default function TiltCard({ children }: { children: ReactNode }) {
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
    el.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 4}deg`);
  };
  const reset = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };

  return (
    <article data-tilt className="service-card" onPointerMove={move} onPointerLeave={reset}>
      {children}
    </article>
  );
}
