"use client";

import { useEffect } from "react";
import { CheckIcon } from "@phosphor-icons/react/ssr";
import { useToast } from "@/store/toastStore";

const VISIBLE_MS = 6000;

/** Green confirmation pill, fixed to the bottom centre of the viewport. Announced politely to screen readers. */
export function ToastHost() {
  const toast = useToast((state) => state.toast);
  const dismiss = useToast((state) => state.dismiss);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(dismiss, VISIBLE_MS);
    return () => window.clearTimeout(timer);
  }, [toast, dismiss]);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-8 z-[60] flex justify-center px-4">
      {toast ? (
        <div
          key={toast.id}
          className={`pointer-events-auto flex min-h-[41px] max-w-full animate-toast-in items-center gap-3 rounded-md px-[18px] py-2.5 text-caption-medium text-text-inverse shadow-elevation-md ${
            toast.tone === "saved" ? "bg-surface-success-deep" : "bg-surface-success"
          }`}
        >
          <CheckIcon aria-hidden="true" size={16} className="shrink-0" />
          <span>{toast.text}</span>
          {toast.action ? (
            <button
              type="button"
              onClick={() => {
                toast.action?.onClick();
                dismiss();
              }}
              className="font-semibold underline underline-offset-2 hover:opacity-90"
            >
              {toast.action.label}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
