"use client";

import { create } from "zustand";

/** Which call pop-ups the user closed or postponed. Keys are "<call id>:<phase>", so the "live" one still shows. */
interface NotificationState {
  dismissed: string[];
  /** Mock time until which a postponed pop-up stays hidden. */
  snoozed: Record<string, number>;
  dismiss: (key: string) => void;
  snooze: (key: string, until: number) => void;
  wake: (key: string) => void;
  reset: () => void;
}

export const useNotifications = create<NotificationState>()((set) => ({
  dismissed: [],
  snoozed: {},
  dismiss: (key) => set((state) => ({ dismissed: [...state.dismissed, key] })),
  snooze: (key, until) => set((state) => ({ snoozed: { ...state.snoozed, [key]: until } })),
  wake: (key) => set((state) => ({ snoozed: { ...state.snoozed, [key]: 0 } })),
  reset: () => set({ dismissed: [], snoozed: {} }),
}));
