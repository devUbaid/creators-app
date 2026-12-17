"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SessionUser {
  email: string;
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl?: string;
}

interface SessionState {
  user: SessionUser | null;
  signIn: (user: SessionUser) => void;
  updateUser: (patch: Partial<SessionUser>) => void;
  signOut: () => void;
}

/** Mock session, persisted in localStorage so a refresh keeps the user signed in. */
export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      signIn: (user) => set({ user }),
      updateUser: (patch) => set((state) => (state.user ? { user: { ...state.user, ...patch } } : state)),
      signOut: () => set({ user: null }),
    }),
    { name: "creators-session" },
  ),
);
