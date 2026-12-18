"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { cloneAvailability, SEED_AVAILABILITY, type AvailabilityState } from "@/lib/availability";

interface AvailabilityStore {
  /** The last saved availability; the page edits a draft copy until "Save availability". */
  saved: AvailabilityState;
  save: (next: AvailabilityState) => void;
  reset: () => void;
}

export const useAvailability = create<AvailabilityStore>()(
  persist(
    (set) => ({
      saved: SEED_AVAILABILITY,
      save: (next) => set({ saved: cloneAvailability(next) }),
      reset: () => set({ saved: SEED_AVAILABILITY }),
    }),
    { name: "creators-availability" },
  ),
);
