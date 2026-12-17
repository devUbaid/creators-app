"use client";

import { useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { isStrongPassword, PASSWORD_RULE_MESSAGE } from "@/lib/password";
import { useAuthFlow } from "@/store/authStore";
import { AuthCard, BackButton, EmailChip, StepHeading } from "./AuthShell";
import { useAuthNav } from "./useAuthNav";

const passwordSchema = z.object({
  // Same rule on the client and the server: 8+ chars with a letter, a number and a symbol.
  password: z.string().refine(isStrongPassword, PASSWORD_RULE_MESSAGE),
});
type PasswordForm = z.infer<typeof passwordSchema>;

/** 3c — Continue with email (new account): create a password. */
export function SignupStep({ titleId }: { titleId: string }) {
  const { go } = useAuthNav();
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const email = useAuthFlow((state) => state.email);
  const [pending, setPending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<PasswordForm>({
    defaultValues: { password: "" },
    mode: "onTouched",
    resolver: zodResolver(passwordSchema),
  });
  const value = useWatch({ control, name: "password" }) ?? "";
  const message = serverError ?? errors.password?.message;

  async function onSubmit({ password }: PasswordForm) {
    setPending(true);
    setServerError(null);
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setServerError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      go("profile");
    } catch {
      setServerError("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthCard>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="px-6 pb-8 pt-8 sm:px-12 sm:pb-12 sm:pt-12">
        <BackButton onClick={() => go("email", "replace")} label="Back to email" />
        <EmailChip email={email} onEdit={() => go("email", "replace")} />
        <StepHeading id={titleId} title="Create a password" description="You're creating a new Creators.app account." />
        <PasswordInput
          id={inputId}
          autoComplete="new-password"
          placeholder="Create a password"
          invalid={Boolean(message)}
          aria-describedby={messageId}
          wrapperClassName="mt-[23px]"
          {...register("password", { onChange: () => setServerError(null) })}
        />
        <div id={messageId} role="status" aria-live="polite" className="mt-3 min-h-4">
          {message ? (
            <FieldError>{message}</FieldError>
          ) : (
            <p className="text-helper text-text-tertiary">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
          )}
        </div>
        <Button type="submit" fullWidth className="mt-[23px]" disabled={!isStrongPassword(value) || pending}>
          Create Account
        </Button>
      </form>
    </AuthCard>
  );
}
