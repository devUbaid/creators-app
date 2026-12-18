"use client";

import { useId, useState } from "react";
import { Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/cn";
import { formatDay, formatInr, formatTime, parseLocal } from "@/lib/time";
import type { BookingRequest, DeclineReason } from "@/types/bookings";

const REASONS: { value: DeclineReason; label: string }[] = [
  { value: "unavailable", label: "I’m not available then" },
  { value: "not-offered", label: "Not something I offer" },
  { value: "fully-booked", label: "Fully booked this week" },
  { value: "other", label: "Other" },
];

const MAX_MESSAGE = 300;

export interface DeclineDetails {
  reason: DeclineReason;
  message: string;
  sendLink: boolean;
}

interface DeclineModalProps {
  request: BookingRequest;
  onCancel: () => void;
  onConfirm: (details: DeclineDetails) => void;
}

/** C36: pick a reason, add an optional note, decline and refund. */
export function DeclineModal({ request, onCancel, onConfirm }: DeclineModalProps) {
  const [reason, setReason] = useState<DeclineReason>("unavailable");
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const groupId = useId();
  const messageId = useId();
  const helperId = useId();
  const titleId = useId();
  const firstName = request.name.split(" ")[0];
  const start = parseLocal(request.start);

  return (
    <Modal
      onClose={onCancel}
      labelledBy={titleId}
      backdropClassName="bg-overlay-modal"
      panelClassName="relative top-1 max-w-[560px] rounded-2xl bg-surface-raised shadow-elevation-lg"
    >
      <form
        className="px-7 pb-7 pt-[26px]"
        onSubmit={(event) => {
          event.preventDefault();
          onConfirm({ reason, message: message.trim(), sendLink });
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-[19px] font-semibold leading-7 text-text-strong">
              Decline {firstName}’s request?
            </h2>
            <p className="text-body-sm text-text-secondary">
              {formatDay(start)} · {formatTime(start)} · {request.kind === "video" ? "Video" : "Voice"} ·{" "}
              {request.minutes} min · {formatInr(request.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="-mr-1 -mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md text-text-secondary hover:bg-surface-hover"
          >
            <X aria-hidden="true" size={18} strokeWidth={1.5} />
          </button>
        </div>

        <fieldset className="mt-4">
          <legend className="text-button-sm text-text-strong">Reason</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {REASONS.map((option) => (
              <label key={option.value} className="cursor-pointer">
                <input
                  type="radio"
                  name={groupId}
                  value={option.value}
                  checked={reason === option.value}
                  onChange={() => setReason(option.value)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "flex h-[33px] items-center rounded-full border px-3 text-[13px] font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-border-focus",
                    reason === option.value
                      ? "border-button-primary bg-button-primary text-text-inverse"
                      : "border-border-default bg-surface-raised text-text-strong hover:bg-surface-hover",
                  )}
                >
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-4">
          <label htmlFor={messageId} className="text-button-sm text-text-strong">
            Message for {firstName} <span className="font-normal text-text-tertiary">(optional)</span>
          </label>
          <p id={helperId} className="mt-1 text-small text-text-secondary">
            {firstName} will see this. A short note on why helps.
          </p>
          <div className="relative mt-1.5 h-[91px] rounded-md border-2 border-button-primary bg-surface-raised focus-within:outline-none">
            <textarea
              id={messageId}
              autoFocus
              value={message}
              maxLength={MAX_MESSAGE}
              onChange={(event) => setMessage(event.target.value)}
              aria-describedby={helperId}
              placeholder={`e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`}
              className="size-full resize-none bg-transparent px-3 pb-6 pt-3 text-body-sm text-text-strong outline-none placeholder:text-text-muted"
            />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-3 text-micro text-text-muted">
              {message.length} / {MAX_MESSAGE}
            </span>
          </div>
        </div>

        <Checkbox
          className="mt-4"
          checked={sendLink}
          onChange={(event) => setSendLink(event.target.checked)}
          label={`Send my booking link so ${firstName} can pick another time`}
          description="They’ll see your open times for the next 30 days."
        />

        <p className="mt-4 flex items-center gap-2 rounded-md bg-surface-sidebar px-3.5 py-[11px] text-small text-text-primary">
          <Wallet aria-hidden="true" size={14} strokeWidth={1.25} className="shrink-0" />
          {firstName} gets {request.pronoun} {formatInr(request.price)} back automatically. The slot opens up for others.
        </p>

        <div className="mt-[18px] flex justify-end gap-2.5">
          <Button variant="outline" size="md" className="h-[42px] px-5" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="danger" size="md" type="submit" className="h-[42px] px-[18px]">
            Decline request
          </Button>
        </div>
      </form>
    </Modal>
  );
}
