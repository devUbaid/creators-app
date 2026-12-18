"use client";

import { useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { useAuthFlow } from "@/store/authStore";
import { startSession, type Account } from "./session";
import { AuthCard, BackButton, EmailChip, StepHeading } from "./AuthShell";
import { useAuthNav } from "./useAuthNav";

/** 3b — Continue with email (existing account). */
export function PasswordStep({ titleId }: { titleId: string }) {
  const { go, router } = useAuthNav();
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const email = useAuthFlow((state) => state.email);
  const resetFlow = useAuthFlow((state) => state.reset);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const { register, handleSubmit, control } = useForm<{ password: string }>({ defaultValues: { password: "" } });
  const value = useWatch({ control, name: "password" }) ?? "";

  async function onSubmit({ password }: { password: string }) {
    setPending(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await response.json()) as Partial<Account> & { error?: string };
      if (!response.ok || !data.user) {
        setError(data.error ?? "Incorrect password. Try again or reset it.");
        return;
      }
      // An account whose profile was never finished carries on where it stopped.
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
  }

  return (
    <AuthCard>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="px-6 pb-8 pt-8 sm:px-12 sm:pb-12 sm:pt-12">
        <BackButton onClick={() => go("email", "replace")} label="Back to email" />
        <EmailChip email={email} onEdit={() => go("email", "replace")} />
        <StepHeading id={titleId} title="Enter your password" description="Welcome back! Enter your password to continue." />
        <PasswordInput
          id={inputId}
          autoComplete="current-password"
          placeholder="Enter your password"
          invalid={Boolean(error)}
          aria-describedby={errorId}
          wrapperClassName="mt-[23px]"
          {...register("password", { onChange: () => setError(null) })}
        />
        <FieldError id={errorId} className={error ? "mt-2" : undefined}>
          {error}
        </FieldError>
        <div className={error ? "mt-[7px] flex h-6 justify-end" : "mt-2 flex h-6 justify-end"}>
          <button
            type="button"
            onClick={() => go("reset")}
            className="rounded-sm pt-0.5 text-button-lg text-text-strong hover:underline"
          >
            Forgot password?
          </button>
        </div>
        <Button type="submit" fullWidth className="mt-6" disabled={!value || pending}>
          Log In
        </Button>
      </form>
    </AuthCard>
  );
}
