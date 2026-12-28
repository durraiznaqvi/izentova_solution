"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fades content in on scroll. Server HTML is fully visible; only elements
 * that start below the fold are hidden, so there is no LCP or no-JS penalty.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal-hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        // also reveal anything already scrolled past (anchor jumps)
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          el.style.transitionDelay = `${delay}s`;
          el.classList.replace("reveal-hidden", "reveal-shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
