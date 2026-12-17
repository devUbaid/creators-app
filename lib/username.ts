export const USERNAME_MIN = 3;
export const USERNAME_MAX = 20;
const USERNAME_RE = /^[a-z0-9._]+$/;

/** Returns an error message, or null when the username is well-formed. */
export function usernameFormatError(value: string): string | null {
  if (value.length < USERNAME_MIN || value.length > USERNAME_MAX) {
    return `Username must be ${USERNAME_MIN}–${USERNAME_MAX} characters.`;
  }
  if (!USERNAME_RE.test(value)) return "Use only lowercase letters, numbers, dots and underscores.";
  return null;
}

const clean = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Candidate usernames derived from the person's name, e.g. aanya.kapoor, aanya_k, itsaanya. */
export function usernameCandidates(firstName: string, lastName: string): string[] {
  const first = clean(firstName);
  const last = clean(lastName);
  if (!first) return [];
  return [last ? `${first}.${last}` : "", last ? `${first}_${last[0]}` : "", `its${first}`].filter(Boolean);
}
