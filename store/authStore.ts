"use client";

import { create } from "zustand";

export interface ProfileDraft {
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl: string;
}

const emptyProfile: ProfileDraft = { firstName: "", lastName: "", username: "", avatarUrl: "" };

/** State for the registration / login flow (the modal on the landing page). */
interface AuthFlowState {
  email: string;
  phone: string;
  /** true when the email entered has no account yet (3c) or the phone is unknown. */
  isNewUser: boolean;
  /** 3f draft, kept here so Back / re-opening the step doesn't lose what was typed. */
  profile: ProfileDraft;
  setProfile: (patch: Partial<ProfileDraft>) => void;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setIsNewUser: (value: boolean) => void;
  reset: () => void;
}

export const useAuthFlow = create<AuthFlowState>((set) => ({
  email: "",
  phone: "",
  isNewUser: false,
  profile: emptyProfile,
  setProfile: (patch) => set((state) => ({ profile: { ...state.profile, ...patch } })),
  setEmail: (email) => set({ email }),
  setPhone: (phone) => set({ phone }),
  setIsNewUser: (isNewUser) => set({ isNewUser }),
  reset: () => set({ email: "", phone: "", isNewUser: false, profile: emptyProfile }),
}));
