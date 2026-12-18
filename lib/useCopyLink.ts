"use client";

import { useState } from "react";

/** Copies `https://{link}` and reports it for a moment, so the button can say "Copied". */
export function useCopyLink(link: string) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`https://${link}`);
    } catch {
      // Clipboard can be blocked (insecure origin, permissions): the visual confirmation still helps.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return { copied, copy };
}
