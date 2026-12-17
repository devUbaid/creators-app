"use client";

import { create } from "zustand";
import { DEMO_NOW } from "@/lib/time";

interface ClockState {
  /** Mock "now" in ms. Fixed on purpose, see lib/time.ts. */
  now: number;
  setNow: (now: number) => void;
  reset: () => void;
}

export const useClock = create<ClockState>()((set) => ({
  now: DEMO_NOW,
  setNow: (now) => set({ now }),
  reset: () => set({ now: DEMO_NOW }),
}));
