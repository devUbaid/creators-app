"use client";

import { create } from "zustand";

interface LeaveGuardState {
  dirty: boolean;
  requestLeave: ((href: string) => void) | null;
  setGuard: (dirty: boolean, requestLeave: ((href: string) => void) | null) => void;
}

export const useLeaveGuard = create<LeaveGuardState>()((set) => ({
  dirty: false,
  requestLeave: null,
  setGuard: (dirty, requestLeave) => set({ dirty, requestLeave }),
}));
