"use client";

import { create } from "zustand";

interface LeaveGuardState {
  /** True while the availability page has unsaved edits. */
  dirty: boolean;
  /** Set by the page: asks the user what to do before navigating to `href`. */
  requestLeave: ((href: string) => void) | null;
  setGuard: (dirty: boolean, requestLeave: ((href: string) => void) | null) => void;
}

/** Lets the sidebar and other links ask the availability page for permission to leave. */
export const useLeaveGuard = create<LeaveGuardState>()((set) => ({
  dirty: false,
  requestLeave: null,
  setGuard: (dirty, requestLeave) => set({ dirty, requestLeave }),
}));
