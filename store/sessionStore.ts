"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SessionUser, SiteColor, SiteFont, SiteTheme } from "@/types/session";

export type { SessionUser, SiteColor, SiteFont, SiteTheme };

export const DEFAULT_SITE_THEME: SiteTheme = { color: "purple", font: "geist" };

interface SessionState {
  user: SessionUser | null;
  /** Email or number of the last account used here; kept after sign-out to notice a change of account. */
  account: string;
  site: SiteTheme;
  setSite: (site: SiteTheme) => void;
  signIn: (user: SessionUser) => void;
  updateUser: (patch: Partial<SessionUser>) => void;
  signOut: () => void;
}

/**
 * The signed-in account as the browser last saw it, persisted so screens render at once after a refresh. The real
 * session is the httpOnly cookie; useRequireAuth checks this copy against it.
 */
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
