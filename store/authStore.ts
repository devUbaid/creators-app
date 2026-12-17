"use client";

import { create } from "zustand";

/** State for the registration / login flow (the modal on the landing page). */
interface AuthFlowState {
  email: string;
  phone: string;
  /** true when the email entered has no account yet (3c) or the phone is unknown. */
  isNewUser: boolean;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setIsNewUser: (value: boolean) => void;
  reset: () => void;
}

export const useAuthFlow = create<AuthFlowState>((set) => ({
  email: "",
  phone: "",
  isNewUser: false,
  setEmail: (email) => set({ email }),
  setPhone: (phone) => set({ phone }),
  setIsNewUser: (isNewUser) => set({ isNewUser }),
  reset: () => set({ email: "", phone: "", isNewUser: false }),
}));
