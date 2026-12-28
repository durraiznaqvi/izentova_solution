"use client";

import { consentEvent, gaId } from "@/lib/analytics";

export default function ConsentSettings() {
  if (!gaId) return null;
  return (
    <button type="button" className="hover:text-white" onClick={() => window.dispatchEvent(new Event(consentEvent))}>
      Cookie settings
    </button>
  );
}
