"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SessionUser, SiteColor, SiteFont, SiteTheme } from "@/types/session";

export type { SessionUser, SiteColor, SiteFont, SiteTheme };

export const DEFAULT_SITE_THEME: SiteTheme = { color: "purple", font: "geist" };

interface SessionState {
  user: SessionUser | null;
  // last account used on this browser
  account: string;
  site: SiteTheme;
  setSite: (site: SiteTheme) => void;
  signIn: (user: SessionUser) => void;
  updateUser: (patch: Partial<SessionUser>) => void;
  signOut: () => void;
}

// copy of the logged in user, the real session is the cookie
export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      account: "",
      site: DEFAULT_SITE_THEME,
      setSite: (site) => set({ site }),
      signIn: (user) => set({ user, account: user.email || user.phone || "" }),
      updateUser: (patch) => set((state) => (state.user ? { user: { ...state.user, ...patch } } : state)),
      signOut: () => set({ user: null }),
    }),
    { name: "creators-session" },
  ),
);
