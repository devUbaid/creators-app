"use client";

import { useState } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import { useToast } from "@/store/toastStore";

/** Floating "Your booking page creator.link/{username} [Copy] [Open]" pill, bottom right. */
export function BookingLinkPill({ username }: { username: string }) {
  const showToast = useToast((state) => state.show);
  const [copied, setCopied] = useState(false);
  const link = `creator.link/${username}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(`https://${link}`);
    } catch {
      // Clipboard can be blocked (insecure origin, permissions): the visual confirmation still helps.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div
      aria-label="Your booking page"
      role="group"
      className="fixed bottom-6 right-4 z-30 flex items-center gap-3 rounded-full border border-border-default bg-surface-raised py-[7px] pl-4 pr-2 shadow-elevation-md sm:right-8"
    >
      <Globe aria-hidden="true" size={16} strokeWidth={1.25} className="hidden shrink-0 text-text-secondary sm:block" />
      <div className="min-w-0 leading-none">
        <p className="text-[10.5px] text-text-muted">Your booking page</p>
        <p className="mt-1 text-[12.5px] font-semibold text-text-strong">{link}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="h-9 rounded-full border border-border-default bg-surface-raised px-4 text-button-sm text-text-strong hover:bg-surface-hover"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
      <button
        type="button"
        onClick={() => showToast("Your public booking page isn’t part of this demo")}
        className="flex h-9 items-center gap-2 rounded-full bg-button-primary px-4 text-button-sm text-text-inverse hover:bg-button-primary-hover"
      >
        <ArrowUpRight aria-hidden="true" size={13} strokeWidth={1.75} />
        Open
      </button>
    </div>
  );
}
