"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/Input";
import { OtpInput } from "@/components/ui/OtpInput";
import { formatPhone } from "@/lib/phone";
import { useAuthFlow } from "@/store/authStore";
import { AuthCard, BackButton, StepHeading } from "./AuthShell";
import { startSession, type Account } from "./session";
import { useAuthNav } from "./useAuthNav";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

const clock = (seconds: number) => `00:${String(seconds).padStart(2, "0")}`;

/** 3e — OTP verification for the mobile-number sign-in. */
export function OtpStep({ titleId }: { titleId: string }) {
  const { go, router } = useAuthNav();
  const phone = useAuthFlow((state) => state.phone);
  const resetFlow = useAuthFlow((state) => state.reset);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  // The countdown is derived from a deadline, so a resend only has to move the deadline.
  const [deadline, setDeadline] = useState(() => Date.now() + RESEND_SECONDS * 1000);
  const [now, setNow] = useState(() => Date.now());
  const errorId = "otp-error";

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.ceil((deadline - now) / 1000));

  const complete = code.length === OTP_LENGTH;

  const verify = useCallback(async () => {
    if (!complete || pending) return;
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, code }),
      });
      const data = (await response.json().catch(() => ({}))) as Partial<Account> & { error?: string };
      if (!response.ok || !data.user) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      // A number that already has a profile is logged straight in.
      if (!data.complete) {
        go("profile");
        return;
      }
      startSession(data as Account);
      resetFlow();
      router.replace("/dashboard");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }, [code, complete, go, pending, phone, resetFlow, router]);

  function resend() {
    setCode("");
    setError(null);
    const start = Date.now();
    setNow(start);
    setDeadline(start + RESEND_SECONDS * 1000);
  }

  return (
    <AuthCard>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void verify();
        }}
        noValidate
        className="px-6 pb-8 pt-8 sm:px-12 sm:pb-12 sm:pt-12"
      >
        <BackButton onClick={() => go("phone", "replace")} label="Back to mobile number" />
        <StepHeading
          id={titleId}
          title="Enter verification code"
          description={<>We sent a 6-digit code to <span className="whitespace-nowrap">{formatPhone(phone) || "your phone"}</span>.</>}
        />
        <div className="mt-[23px]">
          <OtpInput
            value={code}
            onChange={(next) => {
              setCode(next);
              setError(null);
            }}
            invalid={Boolean(error)}
            disabled={pending}
            describedBy={errorId}
            onEnter={() => void verify()}
          />
        </div>
        <FieldError id={errorId} className={error ? "mt-6" : undefined}>
          {error}
        </FieldError>
        <p className={`flex h-4 items-center justify-center gap-1 text-small ${error ? "mt-[23px]" : "mt-[21px]"}`}>
          <span className="text-text-secondary">Didn&apos;t get a code?</span>
          {seconds > 0 ? (
            <span className="text-text-primary" aria-live="off">
              Resend in {clock(seconds)}
            </span>
          ) : (
            <button type="button" onClick={resend} className="rounded-sm text-small text-text-primary underline-offset-2 hover:underline">
              Resend code
            </button>
          )}
        </p>
        <Button type="submit" fullWidth className="mt-6" disabled={!complete || pending}>
          Verify
        </Button>
      </form>
    </AuthCard>
  );
}
