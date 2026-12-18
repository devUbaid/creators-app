"use client";

import { useCallback } from "react";
import { useToast } from "@/store/toastStore";

// no call screen yet
export function useJoinCall() {
  const show = useToast((state) => state.show);
  return useCallback(() => show("The call room isn’t part of this demo"), [show]);
}
