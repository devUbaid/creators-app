"use client";

import { useCallback, useId } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import { isAuthStep, type AuthStep } from "@/types/auth";
import { AuthCard } from "./AuthShell";
import { PasswordStep } from "./PasswordStep";
import { InboxStep, ResetStep } from "./ResetSteps";
import { OtpStep } from "./OtpStep";
import { ProfileStep } from "./ProfileStep";
import { SignInStep } from "./SignInStep";
import { SignupStep } from "./SignupStep";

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
      {renderStep(raw, titleId)}
    </Modal>
  );
}

function renderStep(step: AuthStep, titleId: string) {
  switch (step) {
    case "email":
    case "phone":
      return <SignInStep mode={step} titleId={titleId} />;
    case "password":
      return <PasswordStep titleId={titleId} />;
    case "reset":
      return <ResetStep titleId={titleId} />;
    case "inbox":
      return <InboxStep titleId={titleId} />;
    case "otp":
      return <OtpStep titleId={titleId} />;
    case "profile":
      return <ProfileStep titleId={titleId} />;
    case "signup":
      return <SignupStep titleId={titleId} />;
    default:
      return (
        <AuthCard className="p-12">
          <h2 id={titleId} className="text-subheading-lg text-text-primary">
            Next step: {step}
          </h2>
          <p className="mt-1 text-body text-text-secondary">This screen is built in the next iteration.</p>
        </AuthCard>
      );
  }
}
