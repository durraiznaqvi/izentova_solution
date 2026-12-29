"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { consentEvent, consentKey, gaId, track } from "@/lib/analytics";

type Choice = "unknown" | "ask" | "yes" | "no";

export default function Analytics() {
  const [choice, setChoice] = useState<Choice>("unknown");

  useEffect(() => {
    if (!gaId) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(consentKey);
    } catch {}
    // storage is only readable after mounting
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(saved === "yes" || saved === "no" ? saved : "ask");
    const reopen = () => setChoice("ask");
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      const page = window.location.pathname;
      if (href.startsWith("mailto:")) track("email_click", { page });
      else if (href.startsWith("tel:")) track("phone_click", { page });
      else if (href === "/contact") track("contact_cta_click", { page });
    };
    window.addEventListener(consentEvent, reopen);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(consentEvent, reopen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  function decide(next: "yes" | "no") {
    try {
      localStorage.setItem(consentKey, next);
    } catch {}
    (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = next === "no";
    setChoice(next);
  }

  if (!gaId) return null;
  return (
    <>
      {choice === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {choice === "ask" && (
        <div
          role="region"
          aria-label="Analytics consent"
          className="fixed inset-x-3 bottom-3 z-[150] mx-auto max-w-[640px] rounded-2xl border border-[var(--line)] bg-white p-5 shadow-[var(--shadow-lift)]"
        >
          <p className="text-[14px] text-[var(--ink)]">
            May we use Google Analytics cookies to see how this site is used?{" "}
            <Link href="/privacy-policy" className="underline">Privacy policy</Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary" onClick={() => decide("yes")}>Accept</button>
            <button type="button" className="btn btn-ghost" onClick={() => decide("no")}>Decline</button>
          </div>
        </div>
      )}
    </>
  );
}
