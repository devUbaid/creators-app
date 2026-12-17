"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AppleIcon, GoogleIcon, MailIcon, PhoneIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { FieldError, Input } from "@/components/ui/Input";
import { useAuthFlow } from "@/store/authStore";
import { AuthCard, CheckerAvatar } from "./AuthShell";

const emailSchema = z.object({
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
});
const phoneSchema = z.object({
  phone: z
    .string()
    .trim()
    .refine((value) => /^\+?\d{10,13}$/.test(value.replace(/[\s-]/g, "")), "Please enter a valid mobile number."),
});

type Mode = "email" | "phone";

/** 3a — Sign in or sign up. `mode` switches between the email and the mobile-number variant. */
export function SignInStep({ mode, titleId }: { mode: Mode; titleId: string }) {
  return (
    <AuthCard>
      <div className="px-6 pb-6 pt-8 sm:px-12 sm:pb-8 sm:pt-12">
        <CheckerAvatar />
        <h2 id={titleId} className="mt-6 text-center text-subheading-lg text-text-primary">
          Welcome to Creators.app
        </h2>
        <p className="mt-1 text-center text-body text-text-secondary">Please sign in or sign up below.</p>
        {mode === "email" ? <EmailForm /> : <PhoneForm />}
      </div>
      {mode === "email" ? <SocialButtons /> : null}
    </AuthCard>
  );
}

function ModeToggle({ mode }: { mode: Mode }) {
  const router = useRouter();
  const Icon = mode === "email" ? PhoneIcon : MailIcon;
  return (
    <button
      type="button"
      onClick={() => router.replace(mode === "email" ? "/?auth=phone" : "/?auth=email", { scroll: false })}
      className="-mr-1 flex items-center gap-2 rounded-sm py-0.5 pl-1 pr-1 text-button-lg text-text-secondary transition-colors hover:text-text-primary"
    >
      <Icon size={16} className="text-text-primary" />
      {mode === "email" ? "Use Mobile Number" : "Use Email"}
    </button>
  );
}

function EmailForm() {
  const router = useRouter();
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const { email, setEmail, setIsNewUser } = useAuthFlow();
  const [pending, setPending] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: { email },
  });
  const value = useWatch({ control, name: "email" }) ?? "";
  const message = errors.email?.message;

  async function onSubmit({ email: address }: z.infer<typeof emailSchema>) {
    setPending(true);
    try {
      const response = await fetch("/api/auth/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: address }),
      });
      if (!response.ok) throw new Error("lookup failed");
      const { exists } = (await response.json()) as { exists: boolean };
      setEmail(address);
      setIsNewUser(!exists);
      router.push(exists ? "/?auth=password" : "/?auth=signup", { scroll: false });
    } catch {
      setError("email", { message: "Something went wrong. Please try again." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="mt-6 flex h-6 items-center justify-between">
        <label htmlFor={inputId} className="text-button-lg text-text-primary">
          Email
        </label>
        <ModeToggle mode="email" />
      </div>
      <Input
        id={inputId}
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder="you@email.com"
        invalid={Boolean(message)}
        aria-describedby={errorId}
        wrapperClassName="mt-6"
        {...register("email")}
      />
      <FieldError id={errorId} className={message ? "mt-6" : undefined}>
        {message}
      </FieldError>
      <Button type="submit" variant="primary" fullWidth className="mt-6" disabled={!value.trim() || pending}>
        Continue with Email
      </Button>
    </form>
  );
}

function PhoneForm() {
  const router = useRouter();
  const inputId = useId();
  const { phone, setPhone } = useAuthFlow();
  const { register, handleSubmit, control } = useForm<z.infer<typeof phoneSchema>>({
    resolver: zodResolver(phoneSchema),
    mode: "onChange",
    defaultValues: { phone },
  });
  const value = useWatch({ control, name: "phone" }) ?? "";
  const valid = phoneSchema.safeParse({ phone: value }).success;

  function onSubmit({ phone: number }: z.infer<typeof phoneSchema>) {
    setPhone(number.trim());
    router.push("/?auth=otp", { scroll: false });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="mt-6 flex h-6 items-center justify-between">
        <label htmlFor={inputId} className="text-button-lg text-text-primary">
          Mobile number
        </label>
        <ModeToggle mode="phone" />
      </div>
      <Input
        id={inputId}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+91 00000 00000"
        wrapperClassName="mt-6"
        {...register("phone")}
      />
      <Button type="submit" variant="primary" fullWidth className="mt-6" disabled={!valid}>
        Send Code
      </Button>
    </form>
  );
}

function SocialButtons() {
  // Mock: social sign-in is not wired to a provider in this demo.
  return (
    <div className="flex flex-col gap-3 border-t border-border-subtle px-6 pb-8 pt-6 sm:px-12 sm:pb-12 sm:pt-8">
      <Button variant="social" size="social" className="gap-2.5" fullWidth>
        <GoogleIcon size={20} />
        Sign in with Google
      </Button>
      <Button variant="social" size="social" className="gap-2.5" fullWidth>
        <AppleIcon size={20} className="text-text-strong" />
        Sign in with Apple
      </Button>
    </div>
  );
}
