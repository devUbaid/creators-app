"use client";

import { create } from "zustand";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastMessage {
  id: number;
  text: string;
  action?: ToastAction;
  /** C40b draws the "saved" toast in a deeper green than the others. */
  tone?: "saved";
}

interface ToastState {
  toast: ToastMessage | null;
  show: (text: string, action?: ToastAction, tone?: ToastMessage["tone"]) => void;
  dismiss: () => void;
}

let nextId = 1;

export const useToast = create<ToastState>()((set) => ({
  toast: null,
  show: (text, action, tone) => set({ toast: { id: nextId++, text, action, tone } }),
  dismiss: () => set({ toast: null }),
}));
