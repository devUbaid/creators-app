"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SessionUser {
  email: string;
  /** Set when the account was created with a mobile number instead of an email. */
  phone?: string;
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl?: string;
}

/** Look chosen on the 3g "Make it yours" panel. */
export type SiteColor = "purple" | "charcoal" | "orange" | "red";
export type SiteFont = "geist" | "figtree" | "dm-sans" | "urbanist";
export interface SiteTheme {
  color: SiteColor;
  font: SiteFont;
}
export const DEFAULT_SITE_THEME: SiteTheme = { color: "purple", font: "geist" };

interface SessionState {
  user: SessionUser | null;
  site: SiteTheme;
  setSite: (site: SiteTheme) => void;
  signIn: (user: SessionUser) => void;
  updateUser: (patch: Partial<SessionUser>) => void;
  signOut: () => void;
}

/** Mock session, persisted in localStorage so a refresh keeps the user signed in. */
export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      site: DEFAULT_SITE_THEME,
      setSite: (site) => set({ site }),
      signIn: (user) => set({ user }),
      updateUser: (patch) => set((state) => (state.user ? { user: { ...state.user, ...patch } } : state)),
      signOut: () => set({ user: null }),
    }),
    { name: "creators-session" },
  ),
);
