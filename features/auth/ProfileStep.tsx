"use client";

import { useEffect, useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { WarningIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { FieldError, Input } from "@/components/ui/Input";
import { usernameFormatError } from "@/lib/username";
import { useAuthFlow } from "@/store/authStore";
import { AuthCard } from "./AuthShell";
import { AvatarUpload, validateAvatarFile } from "./AvatarUpload";
import { CropModal } from "./CropModal";
import { startSession, type Account } from "./session";
import { useAuthNav } from "./useAuthNav";

const profileSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name."),
  lastName: z.string().trim().min(1, "Enter your last name."),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .superRefine((value, ctx) => {
      const message = usernameFormatError(value);
      if (message) ctx.addIssue({ code: "custom", message });
    }),
});
type ProfileForm = z.infer<typeof profileSchema>;

interface UsernameCheck {
  username: string;
  available: boolean;
  suggestions: string[];
}

const labelClass = "block text-caption-medium text-text-secondary";

/** 3f — Complete your profile: photo (with crop), first/last name and a unique username. */
export function ProfileStep({ titleId }: { titleId: string }) {
  const { router } = useAuthNav();
  const ids = useId();
  const photoErrorId = `${ids}-photo`;
  const usernameMessageId = `${ids}-username`;
  const { email, phone, profile, setProfile, reset: resetFlow } = useAuthFlow();

  const [finished, setFinished] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [check, setCheck] = useState<UsernameCheck | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<ProfileForm>({
    defaultValues: { firstName: profile.firstName, lastName: profile.lastName, username: profile.username },
    mode: "onTouched",
    resolver: zodResolver(profileSchema),
  });
  const [firstName = "", lastName = "", rawUsername = ""] = useWatch({ control, name: ["firstName", "lastName", "username"] });
  const username = rawUsername.toLowerCase();
  const formatError = username ? usernameFormatError(username.trim()) : null;

  // Nothing to build a profile for if the visitor jumped here without starting the flow.
  useEffect(() => {
    if (!finished && !email && !phone) router.replace("/?auth=email", { scroll: false });
  }, [finished, email, phone, router]);

  // Remember the draft so a refresh of the modal state (Back, Esc and reopen) keeps it.
  useEffect(() => {
    setProfile({ firstName, lastName, username });
  }, [firstName, lastName, username, setProfile]);

  // Debounced availability check; a result only counts while it still matches the field.
  useEffect(() => {
    const value = username.trim();
    if (value.length === 0 || usernameFormatError(value)) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/auth/username", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: value, firstName, lastName }),
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data = (await response.json()) as { available: boolean; suggestions: string[] };
        setCheck({ username: value, ...data });
      } catch {
        /* aborted or offline: leave the previous result */
      }
    }, 450);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [username, firstName, lastName]);

  const taken = check !== null && check.username === username.trim() && !check.available;
  const usernameError = formatError ?? errors.username?.message ?? (taken ? "This username is already taken." : null);
  const complete = firstName.trim() !== "" && lastName.trim() !== "" && username.trim() !== "" && !formatError;
  const hasPhoto = profile.avatarUrl !== "";

  function pickFile(file: File) {
    const problem = validateAvatarFile(file);
    if (problem) {
      setPhotoError(problem);
      return;
    }
    setPhotoError(null);
    setPendingFile(file);
  }

  async function onSubmit(values: ProfileForm) {
    if (!hasPhoto) {
      setPhotoError("A profile photo is required");
      return;
    }
    setSubmitting(true);
    setServerError(null);
    try {
      const response = await fetch("/api/auth/username", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: values.username.trim(), firstName: values.firstName, lastName: values.lastName }),
      });
      const data = (await response.json()) as { available?: boolean; suggestions?: string[]; error?: string };
      if (!response.ok) {
        setServerError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      if (!data.available) {
        setCheck({ username: values.username.trim(), available: false, suggestions: data.suggestions ?? [] });
        return;
      }
      const saved = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          username: values.username.trim(),
          avatarUrl: profile.avatarUrl,
        }),
      });
      const account = (await saved.json()) as Partial<Account> & { error?: string };
      if (!saved.ok || !account.user) {
        setServerError(account.error ?? "Something went wrong. Please try again.");
        return;
      }
      startSession(account as Account);
      setFinished(true); // the flow state is cleared next; don't treat that as "visitor skipped ahead"
      resetFlow();
      router.replace("/onboarding/website");
    } catch {
      setServerError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const buttonVariant = photoError === "A profile photo is required" ? "muted" : hasPhoto ? "accent" : "primary";
  const blocked = !complete || submitting || buttonVariant === "muted";

  return (
    <>
      <AuthCard narrow>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="px-6 pb-8 pt-8 sm:px-10 sm:pb-[49px] sm:pt-[45px]">
          <h2 id={titleId} className="text-center text-heading-lg text-text-primary">
            Complete your profile
          </h2>
          <p className="mt-[23px] text-center text-subtitle text-text-secondary">This is how fans will see you.</p>

          <div className="mt-[23px]">
            <AvatarUpload
              avatarUrl={profile.avatarUrl}
              invalid={Boolean(photoError)}
              describedBy={photoErrorId}
              onFile={pickFile}
            />
          </div>
          <div id={photoErrorId} role="status" aria-live="polite">
            {photoError ? (
              <p className="mt-6 flex items-center justify-center gap-1.5 text-field-error text-text-error-strong">
                <WarningIcon
                  size={16}
                  className={`shrink-0 ${photoError === "A profile photo is required" ? "text-border-error-soft" : "text-text-primary"}`}
                />
                <span>{photoError}</span>
              </p>
            ) : null}
          </div>

          <div className={`grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 ${hasPhoto && !photoError ? "mt-5" : "mt-[22px]"}`}>
            <div>
              <label htmlFor={`${ids}-first`} className={labelClass}>
                First Name
              </label>
              <Input
                id={`${ids}-first`}
                autoComplete="given-name"
                placeholder="First name"
                invalid={Boolean(errors.firstName)}
                fieldStyle="profile"
                wrapperClassName="mt-1"
                {...register("firstName")}
              />
              <FieldError className={errors.firstName ? "mt-2" : undefined}>{errors.firstName?.message}</FieldError>
            </div>
            <div>
              <label htmlFor={`${ids}-last`} className={labelClass}>
                Last Name
              </label>
              <Input
                id={`${ids}-last`}
                autoComplete="family-name"
                placeholder="Last name"
                invalid={Boolean(errors.lastName)}
                fieldStyle="profile"
                wrapperClassName="mt-1"
                {...register("lastName")}
              />
              <FieldError className={errors.lastName ? "mt-2" : undefined}>{errors.lastName?.message}</FieldError>
            </div>
          </div>

          <div className="mt-[22px]">
            <label htmlFor={`${ids}-username`} className={labelClass}>
              Username
            </label>
            <Input
              id={`${ids}-username`}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="Choose a username"
              invalid={Boolean(usernameError)}
              aria-describedby={usernameMessageId}
              fieldStyle="profile"
                wrapperClassName="mt-1"
              {...register("username", {
                onChange: (event) => {
                  event.target.value = event.target.value.toLowerCase();
                  setServerError(null);
                },
              })}
            />
            <div id={usernameMessageId} role="status" aria-live="polite">
              {usernameError ? <FieldError className="mt-1.5">{usernameError}</FieldError> : null}
              {taken && check && check.suggestions.length > 0 ? (
                <div className="mt-[5px] flex flex-wrap items-center gap-x-2 gap-y-1.5">
                  <span className="text-helper text-text-tertiary">Try:</span>
                  {check.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setValue("username", suggestion, { shouldDirty: true, shouldValidate: true })}
                      className="h-[23px] rounded-full bg-surface-chip px-2.5 text-helper text-text-strong transition-colors hover:bg-surface-hover"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <p className="mt-6 text-center text-helper text-text-tertiary">creators.app/{username.trim() || "username"}</p>
          {serverError ? (
            <p role="alert" className="mt-3 text-center text-field-error text-text-error">
              {serverError}
            </p>
          ) : null}

          <Button type="submit" variant={buttonVariant} size="roomy" fullWidth className="mt-[23px]" disabled={blocked}>
            Continue
          </Button>
        </form>
      </AuthCard>
      {pendingFile ? (
        <CropModal
          file={pendingFile}
          onCancel={() => setPendingFile(null)}
          onSave={(dataUrl) => {
            setProfile({ avatarUrl: dataUrl });
            setPhotoError(null);
            setPendingFile(null);
          }}
        />
      ) : null}
    </>
  );
}
