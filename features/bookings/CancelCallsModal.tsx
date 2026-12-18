"use client";

import { useId } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { firstName } from "@/lib/calls";
import { formatDay, formatInr, formatTime, parseLocal } from "@/lib/time";
import type { UpcomingCall } from "@/types/bookings";

interface CancelCallsModalProps {
  calls: UpcomingCall[];
  onKeep: () => void;
  onConfirm: () => void;
}

/** Confirm step before cancelling one call ("Cancel call") or every upcoming call (C49). */
export function CancelCallsModal({ calls, onKeep, onConfirm }: CancelCallsModalProps) {
  const titleId = useId();
  const single = calls.length === 1 ? calls[0] : null;
  const total = calls.reduce((sum, call) => sum + call.price, 0);

  return (
    <Modal
      onClose={onKeep}
      labelledBy={titleId}
      backdropClassName="bg-overlay-modal"
      panelClassName="max-w-[440px] rounded-2xl bg-surface-raised shadow-elevation-lg"
    >
      <div className="px-6 pb-6 pt-6">
        <h2 id={titleId} className="text-modal-title text-text-strong">
          {single ? `Cancel your call with ${firstName(single.name)}?` : `Cancel all ${calls.length} upcoming calls?`}
        </h2>
        {single ? (
          <p className="mt-1 text-body-sm text-text-secondary">
            {formatDay(parseLocal(single.start))} · {formatTime(parseLocal(single.start))} ·{" "}
            {single.kind === "video" ? "Video" : "Voice"} · {single.minutes} min · {formatInr(single.price)}
          </p>
        ) : null}
        <p className="mt-3 text-body-sm leading-[21px] text-text-secondary">
          {single
            ? `${firstName(single.name)} is refunded ${formatInr(single.price)} and gets your booking link to pick another time.`
            : `Everyone is refunded (${formatInr(total)} in total) and gets your booking link to pick another time.`}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <Button variant="outline" size="md" onClick={onKeep}>
            {single ? "Keep call" : "Keep calls"}
          </Button>
          <Button variant="danger" size="md" onClick={onConfirm}>
            {single ? "Cancel call" : "Cancel all calls"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
