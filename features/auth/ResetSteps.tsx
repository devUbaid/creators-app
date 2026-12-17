"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAuthFlow } from "@/store/authStore";
import { AuthCard, BackButton, EmailChip, StepHeading } from "./AuthShell";
import { useAuthNav } from "./useAuthNav";

async function requestResetLink(email: string): Promise<boolean> {
  try {
    const response = await fetch("/api/auth/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/** 3b-recovery-1 — Reset password (request). */
export function ResetStep({ titleId }: { titleId: string }) {
  const { go } = useAuthNav();
  const email = useAuthFlow((state) => state.email);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function send() {
    setPending(true);
    setFailed(false);
    const ok = await requestResetLink(email);
    setPending(false);
    if (ok) go("inbox");
    else setFailed(true);
  }

  return (
    <AuthCard>
      <div className="px-6 pb-8 pt-8 sm:px-12 sm:pb-12 sm:pt-12">
        <BackButton onClick={() => go("password", "replace")} label="Back to log in" />
        <EmailChip email={email} onEdit={() => go("email", "replace")} />
        <StepHeading id={titleId} title="Reset your password" description="We'll send a reset link to the email above." />
        <Button fullWidth className="mt-[23px]" onClick={send} disabled={pending}>
          Send Reset Link
        </Button>
        <p role="status" aria-live="polite" className={failed ? "mt-3 text-helper-medium text-text-error" : "sr-only"}>
          {failed ? "Couldn't send the link. Please try again." : ""}
        </p>
      </div>
    </AuthCard>
  );
}

/** 3b-recovery-2 — Check your inbox. */
export function InboxStep({ titleId }: { titleId: string }) {
  const { go } = useAuthNav();
  const email = useAuthFlow((state) => state.email);
  const [resent, setResent] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function resend() {
    const ok = await requestResetLink(email);
    if (!ok) return;
    setResent(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setResent(false), 4000);
  }

  return (
    <AuthCard>
      <div className="px-6 pb-8 pt-8 sm:px-12 sm:pb-12 sm:pt-12">
        <BackButton onClick={() => go("reset", "replace")} label="Back" />
        <EmailChip email={email} onEdit={() => go("email", "replace")} />
        <StepHeading
          id={titleId}
          title="Check your inbox"
          description={`We've sent a password reset link to ${email}.`}
        />
        <Button fullWidth className="mt-[23px]" onClick={() => go("password", "replace")}>
          Back to Log In
        </Button>
        <p role="status" aria-live="polite" className="mt-6 h-4 text-caption-medium leading-4 text-text-secondary">
          {resent ? (
            "Reset link sent again."
          ) : (
            <>
              Didn&apos;t get it?{" "}
              <button type="button" onClick={resend} className="rounded-sm hover:underline">
                Resend link
              </button>
            </>
          )}
        </p>
      </div>
    </AuthCard>
  );
}
