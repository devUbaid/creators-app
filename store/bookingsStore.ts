"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface BookingsState {
  /** Mock "has the creator set up bookings yet" flag: false shows the C0 first-time intro. */
  setupStarted: boolean;
  startSetup: () => void;
  reset: () => void;
}

export const useBookings = create<BookingsState>()(
  persist(
    (set) => ({
      setupStarted: false,
      startSetup: () => set({ setupStarted: true }),
      reset: () => set({ setupStarted: false }),
    }),
    { name: "creators-bookings" },
  ),
);
