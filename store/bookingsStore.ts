"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface BookingsState {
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
