"use client";

import { ArrowUpRightIcon, LinkSimpleIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/cn";
import { useCopyLink } from "@/lib/useCopyLink";
import { useSession } from "@/store/sessionStore";
import { useToast } from "@/store/toastStore";

/** "Your booking link" card under the next call (C36). */
export function BookingLinkCard({ className }: { className?: string }) {
  const username = useSession((state) => state.user?.username);
  const showToast = useToast((state) => state.show);
  const link = `creator.link/${username ?? ""}`;
  const { copied, copy } = useCopyLink(link);

  return (
    <section
      aria-label="Your booking link"
      className={cn("rounded-lg border border-border-default bg-surface-raised p-5", className)}
    >
      <h2 className="text-body-sm font-semibold text-text-strong">Your booking link</h2>
      <p className="mt-3 text-small leading-[17px] text-text-secondary">
        One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who
        they are when booking.
      </p>
      <div className="mt-3 flex h-[47px] items-center gap-2.5 rounded-md bg-surface-sidebar pl-3.5 pr-1.5">
        <LinkSimpleIcon aria-hidden="true" size={13} className="shrink-0 text-text-secondary" />
        <p className="min-w-0 flex-1 truncate text-caption-medium text-text-strong">{link}</p>
        <button
          type="button"
          onClick={copy}
          className="h-[34px] shrink-0 rounded-md border border-border-default bg-surface-raised px-3.5 text-button-sm text-text-strong transition-colors hover:bg-surface-hover"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <button
        type="button"
        onClick={() => showToast("Your public booking page isn’t part of this demo")}
        className="mt-3 flex items-center gap-1.5 rounded-sm text-helper-medium text-text-primary hover:text-text-strong"
      >
        <ArrowUpRightIcon aria-hidden="true" size={12} />
        Preview booking page
      </button>
    </section>
  );
}
