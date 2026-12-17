"use client";

import type { ReactNode } from "react";
import { CalendarDays, Clock, Video, Phone, Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatDay, formatInr, formatRange, parseLocal } from "@/lib/time";
import { useClock } from "@/store/clockStore";
import type { BookingRequest } from "@/types/bookings";

interface RequestDrawerProps {
  request: BookingRequest;
  onClose: () => void;
  onDecline: () => void;
  onAccept: () => void;
}

/** C23: right-hand panel with everything about one fan request. */
export function RequestDrawer({ request, onClose, onDecline, onAccept }: RequestDrawerProps) {
  const now = useClock((state) => state.now);
  const start = parseLocal(request.start);
  const firstName = request.name.split(" ")[0];
  const respondHours = Math.max(0, Math.floor((parseLocal(request.respondBy) - now) / 3_600_000));
  const KindIcon = request.kind === "video" ? Video : Phone;
  const kindLabel = request.kind === "video" ? "Video call" : "Voice call";
  const titleId = "request-drawer-title";

  return (
    <Modal
      placement="right"
      onClose={onClose}
      labelledBy={titleId}
      backdropClassName="bg-overlay-dim"
      panelClassName="max-w-[500px] rounded-l-2xl bg-surface-raised shadow-elevation-lg"
    >
      <div className="flex min-h-dvh flex-col px-7 pt-7">
        <header className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-surface-sidebar text-[20px] font-medium text-text-primary"
          >
            {request.name.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-[19px] font-semibold leading-7 text-text-strong">
              {request.name}
            </h2>
            <p className="text-caption text-text-tertiary">
              @{request.handle} · Fan since {request.fanSince}
            </p>
            <div className="mt-0.5 flex flex-wrap gap-2">
              <span className="rounded-full border border-border-default bg-surface-sidebar px-2.5 py-[2px] text-micro-medium text-text-primary">
                {request.context}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-warning px-2.5 py-[2px] text-micro-medium text-text-warning">
                <Clock aria-hidden="true" size={11} strokeWidth={1.5} />
                Respond in {respondHours}h
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2.5 -mt-1 flex size-8 shrink-0 items-center justify-center rounded-md text-text-secondary hover:bg-surface-hover"
          >
            <X aria-hidden="true" size={18} strokeWidth={1.5} />
          </button>
        </header>

        <div className="mt-[19px] border-t border-border-default pt-[21px]">
          <dl className="flex flex-col gap-2.5">
            <Detail icon={<KindIcon size={14} strokeWidth={1.25} />} label="Call">
              <span className="text-[14px] font-semibold text-text-strong">
                {kindLabel} · {request.minutes} min
              </span>
            </Detail>
            <Detail icon={<CalendarDays size={14} strokeWidth={1.25} />} label="When">
              <span className="text-body-md font-semibold text-text-strong">
                {formatDay(start)} · {formatRange(start, request.minutes)} IST
              </span>
              {request.otherRequests > 0 ? (
                <span className="mt-0.5 block text-small text-text-tertiary">
                  {request.otherRequests} other request{request.otherRequests > 1 ? "s" : ""} for this time — the first
                  one you accept gets the slot
                </span>
              ) : null}
            </Detail>
            <Detail icon={<Wallet size={14} strokeWidth={1.25} />} label="Payment">
              <span className="text-body-md font-semibold text-text-strong">{formatInr(request.price)} paid</span>
              <span className="mt-0.5 block text-small text-text-tertiary">
                Held safely until you accept. Refunded to {firstName} automatically if you decline.
              </span>
            </Detail>
          </dl>

          <section className="mt-5 rounded-xl bg-surface-sidebar px-4 py-[14px]">
            <h3 className="text-small font-medium text-text-primary">Message from {firstName}</h3>
            <p className="mt-2 text-body-sm leading-[21px] text-text-strong">“{request.message}”</p>
          </section>
        </div>

        <footer className="mt-auto flex justify-end gap-2.5 border-t border-border-default pb-[29px] pt-[17px]">
          <Button
            variant="outline"
            size="md"
            className="border-text-error px-[18px] text-text-error hover:bg-surface-danger-subtle"
            onClick={onDecline}
          >
            Decline
          </Button>
          <Button size="md" className="px-[18px]" onClick={onAccept}>
            Accept
          </Button>
        </footer>
      </div>
    </Modal>
  );
}

export function Detail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-px flex size-8 shrink-0 items-center justify-center rounded-md bg-surface-sidebar text-text-primary"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-small text-text-tertiary">{label}</dt>
        <dd>{children}</dd>
      </div>
    </div>
  );
}
