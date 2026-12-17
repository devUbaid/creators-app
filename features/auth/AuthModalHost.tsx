"use client";

import { useCallback, useId } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import { isAuthStep, type AuthStep } from "@/types/auth";
import { AuthCard } from "./AuthShell";
import { SignInStep } from "./SignInStep";

/** Backdrop per step, sampled from the PNGs: 3a is a light veil + slight blur, later steps a stronger blur. */
function backdropFor(step: AuthStep) {
  return step === "email" || step === "phone"
    ? "items-center bg-overlay-auth-light backdrop-blur-auth-light"
    : "items-center bg-overlay-auth backdrop-blur-auth";
}

/** Renders the auth modal when the URL carries ?auth=<step>. */
export function AuthModalHost() {
  const params = useSearchParams();
  const router = useRouter();
  const titleId = useId();
  const raw = params.get("auth");
  const close = useCallback(() => router.replace("/", { scroll: false }), [router]);

  if (!isAuthStep(raw)) return null;

  return (
    <Modal onClose={close} labelledBy={titleId} backdropClassName={backdropFor(raw)}>
      {raw === "email" || raw === "phone" ? (
        <SignInStep mode={raw} titleId={titleId} />
      ) : (
        <AuthCard className="p-12">
          <h2 id={titleId} className="text-subheading-lg text-text-primary">
            Next step: {raw}
          </h2>
          <p className="mt-1 text-body text-text-secondary">This screen is built in the next iteration.</p>
        </AuthCard>
      )}
    </Modal>
  );
}
