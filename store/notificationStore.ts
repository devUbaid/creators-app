"use client";

import { create } from "zustand";

// key is callId:phase
interface NotificationState {
  dismissed: string[];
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
