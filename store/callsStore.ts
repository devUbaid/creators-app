"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SEED_REQUESTS, SEED_UPCOMING } from "@/features/bookings/seed";
import { parseLocal } from "@/lib/time";
import type { BookingRequest, UpcomingCall } from "@/types/bookings";

interface RemovedRequest {
  request: BookingRequest;
  index: number;
}

interface CallsState {
  requests: BookingRequest[];
  upcoming: UpcomingCall[];
  /** What the last decline/accept removed, so "Undo" can put it back. */
  lastRemoved: RemovedRequest | null;
  accept: (id: string) => void;
  decline: (id: string) => void;
  undo: () => void;
  /** Calls removed by the last cancel, so "Undo" can put them back. */
  lastCancelled: UpcomingCall[];
  cancel: (ids: string[]) => void;
  restoreCancelled: () => void;
  reset: () => void;
}

const sortByStart = (calls: UpcomingCall[]) => [...calls].sort((a, b) => parseLocal(a.start) - parseLocal(b.start));

export const useCalls = create<CallsState>()(
  persist(
    (set) => ({
      requests: SEED_REQUESTS,
      upcoming: SEED_UPCOMING,
      lastRemoved: null,
      accept: (id) =>
        set((state) => {
          const index = state.requests.findIndex((request) => request.id === id);
          if (index < 0) return state;
          const request = state.requests[index];
          const call: UpcomingCall = {
            id: `call-${request.id}`,
            name: request.name,
            kind: request.kind,
            minutes: request.minutes,
            price: request.price,
            start: request.start,
          };
          return {
            requests: state.requests.filter((item) => item.id !== id),
            upcoming: sortByStart([...state.upcoming, call]),
            lastRemoved: { request, index },
          };
        }),
      decline: (id) =>
        set((state) => {
          const index = state.requests.findIndex((request) => request.id === id);
          if (index < 0) return state;
          return {
            requests: state.requests.filter((item) => item.id !== id),
            lastRemoved: { request: state.requests[index], index },
          };
        }),
      undo: () =>
        set((state) => {
          if (!state.lastRemoved) return state;
          const { request, index } = state.lastRemoved;
          const requests = [...state.requests];
          requests.splice(Math.min(index, requests.length), 0, request);
          return {
            requests,
            upcoming: state.upcoming.filter((call) => call.id !== `call-${request.id}`),
            lastRemoved: null,
          };
        }),
      lastCancelled: [],
      cancel: (ids) =>
        set((state) => ({
          upcoming: state.upcoming.filter((call) => !ids.includes(call.id)),
          lastCancelled: state.upcoming.filter((call) => ids.includes(call.id)),
        })),
      restoreCancelled: () =>
        set((state) => ({
          upcoming: sortByStart([...state.upcoming, ...state.lastCancelled]),
          lastCancelled: [],
        })),
      reset: () => set({ requests: SEED_REQUESTS, upcoming: SEED_UPCOMING, lastRemoved: null, lastCancelled: [] }),
    }),
    { name: "creators-calls" },
  ),
);
