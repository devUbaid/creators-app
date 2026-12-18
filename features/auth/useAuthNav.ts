"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import type { AuthStep } from "@/types/auth";

export function useAuthNav() {
  const router = useRouter();
  const go = useCallback(
    (step: AuthStep, mode: "push" | "replace" = "push") => {
      const url = `/?auth=${step}`;
      if (mode === "replace") router.replace(url, { scroll: false });
      else router.push(url, { scroll: false });
    },
    [router],
  );
  return { go, router };
}
