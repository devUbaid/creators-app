"use client";

import { CalendarDays, Phone, Video, Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatDay, formatInr, formatRange, parseLocal } from "@/lib/time";
import type { UpcomingCall } from "@/types/bookings";
import { Detail } from "./RequestDrawer";

/** Details panel for an already-booked call (opened from "Details" in the upcoming list). */
export function CallDrawer({ call, onClose }: { call: UpcomingCall; onClose: () => void }) {
  const start = parseLocal(call.start);
  const KindIcon = call.kind === "video" ? Video : Phone;
  const titleId = "call-drawer-title";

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
            {call.name.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-[19px] font-semibold leading-7 text-text-strong">
              {call.name}
            </h2>
            <p className="text-caption text-text-tertiary">Booked call</p>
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
              <span className="text-body-md font-semibold text-text-strong">
                {call.kind === "video" ? "Video call" : "Voice call"} · {call.minutes} min
              </span>
            </Detail>
            <Detail icon={<CalendarDays size={14} strokeWidth={1.25} />} label="When">
              <span className="text-body-md font-semibold text-text-strong">
                {formatDay(start)} · {formatRange(start, call.minutes)} IST
              </span>
            </Detail>
            <Detail icon={<Wallet size={14} strokeWidth={1.25} />} label="Payment">
              <span className="text-body-md font-semibold text-text-strong">{formatInr(call.price)} paid</span>
              <span className="mt-0.5 block text-small text-text-tertiary">Released to you after the call ends.</span>
            </Detail>
          </dl>
        </div>
        <footer className="mt-auto flex justify-end border-t border-border-default pb-[29px] pt-[17px]">
          <Button variant="outline" size="md" onClick={onClose}>
            Close
          </Button>
        </footer>
      </div>
    </Modal>
  );
}
