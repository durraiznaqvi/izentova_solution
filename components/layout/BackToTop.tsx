"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Floating button, bottom right, shown once the visitor has scrolled down. */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => setShow(window.scrollY > 500);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function toTop() {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    // move keyboard focus with the view, since this button is about to disappear
    const main = document.getElementById("main-content");
    main?.setAttribute("tabindex", "-1");
    main?.focus({ preventScroll: true });
  }

  return (
    <button type="button" onClick={toTop} aria-label="Back to top" className="to-top" data-show={show}>
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
