export type AuthStep =
  | "email"
  | "phone"
  | "password"
  | "signup"
  | "reset"
  | "inbox"
  | "otp"
  | "profile";

export const AUTH_STEPS: readonly AuthStep[] = [
  "email",
  "phone",
  "password",
  "signup",
  "reset",
  "inbox",
  "otp",
  "profile",
];

export function isAuthStep(value: string | null): value is AuthStep {
  return value !== null && (AUTH_STEPS as readonly string[]).includes(value);
}
