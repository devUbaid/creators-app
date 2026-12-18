"use client";

import { useId } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export type UnsavedVariant = "leave" | "tab";

interface UnsavedModalProps {
  variant: UnsavedVariant;
  onDiscard: () => void;
  onSave: () => void;
  onStay: () => void;
}

const COPY: Record<UnsavedVariant, { body: string; save: string; stay: string }> = {
  // C41: leaving the page (back link, sidebar, ...)
  leave: {
    body: "You changed your weekly hours. If you leave now, these changes won’t be saved.",
    save: "Save and leave",
    stay: "Keep editing",
  },
  // C42: switching to the Pricing tab
  tab: {
    body: "You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.",
    save: "Save availability",
    stay: "Stay on Availability",
  },
};

/** C41 / C42: "Save changes to availability?" */
export function UnsavedModal({ variant, onDiscard, onSave, onStay }: UnsavedModalProps) {
  const titleId = useId();
  const copy = COPY[variant];
  return (
    <Modal
      onClose={onStay}
      labelledBy={titleId}
      backdropClassName="bg-overlay-modal"
      panelClassName="max-w-[440px] rounded-2xl bg-surface-raised shadow-elevation-lg"
    >
      <div className="px-6 pb-5 pt-6">
        <h2 id={titleId} className="text-modal-title text-text-strong">
          Save changes to availability?
        </h2>
        <p className="mt-3 text-body-sm leading-[21px] text-text-secondary">{copy.body}</p>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <Button variant="outline" size="md" onClick={onDiscard}>
            Discard
          </Button>
          <Button size="md" onClick={onSave}>
            {copy.save}
          </Button>
        </div>
        <button
          type="button"
          onClick={onStay}
          className="mx-auto mt-3.5 block rounded-sm px-2 py-1 text-button-sm text-text-strong hover:underline"
        >
          {copy.stay}
        </button>
      </div>
    </Modal>
  );
}
