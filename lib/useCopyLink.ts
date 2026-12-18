"use client";

import { useState } from "react";

export function useCopyLink(link: string) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`https://${link}`);
    } catch {
      // clipboard can be blocked, ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return { copied, copy };
}
