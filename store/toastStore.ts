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
}

interface ToastState {
  toast: ToastMessage | null;
  show: (text: string, action?: ToastAction) => void;
  dismiss: () => void;
}

let nextId = 1;

export const useToast = create<ToastState>()((set) => ({
  toast: null,
  show: (text, action) => set({ toast: { id: nextId++, text, action } }),
  dismiss: () => set({ toast: null }),
}));
