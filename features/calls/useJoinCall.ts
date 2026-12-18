"use client";

import { useCallback } from "react";
import { useToast } from "@/store/toastStore";

/** The designs stop at the "Join" buttons (no call room), so joining only confirms that. */
export function useJoinCall() {
  const show = useToast((state) => state.show);
  return useCallback(() => show("The call room isn’t part of this demo"), [show]);
}
