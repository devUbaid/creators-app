"use client";

import { create } from "zustand";

export interface ProfileDraft {
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl: string;
}

const emptyProfile: ProfileDraft = { firstName: "", lastName: "", username: "", avatarUrl: "" };

interface AuthFlowState {
  email: string;
  phone: string;
  isNewUser: boolean;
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
