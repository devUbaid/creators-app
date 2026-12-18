import type { SessionUser, SiteTheme } from "@/types/session";
import { getDb } from "./db";

export interface UserRow {
  id: number;
  email: string | null;
  phone: string | null;
  password_hash: string | null;
  first_name: string;
  last_name: string;
  username: string | null;
  avatar: string | null;
  site_color: SiteTheme["color"];
  site_font: SiteTheme["font"];
}

/** What the browser gets about an account. `complete` is false until the profile step was finished. */
export function toAccount(row: UserRow) {
  const user: SessionUser = {
    email: row.email ?? "",
    phone: row.phone ?? undefined,
    firstName: row.first_name,
    lastName: row.last_name,
    username: row.username ?? "",
    avatarUrl: row.avatar ?? undefined,
  };
  return { user, site: { color: row.site_color, font: row.site_font }, complete: row.username !== null };
}

export async function findUserByEmail(email: string) {
  const db = await getDb();
  const [row] = await db.query<UserRow>("SELECT * FROM users WHERE email = $1", [email.toLowerCase()]);
  return row ?? null;
}

/** Null when the email already has an account. */
export async function createEmailUser(email: string, passwordHash: string) {
  const db = await getDb();
  const [row] = await db.query<UserRow>(
    "INSERT INTO users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING RETURNING *",
    [email.toLowerCase(), passwordHash],
  );
  return row ?? null;
}

export async function findOrCreatePhoneUser(phone: string) {
  const db = await getDb();
  await db.query("INSERT INTO users (phone) VALUES ($1) ON CONFLICT (phone) DO NOTHING", [phone]);
  const [row] = await db.query<UserRow>("SELECT * FROM users WHERE phone = $1", [phone]);
  return row;
}

/** The given names that another account already uses. */
export async function takenUsernames(candidates: string[], ownId?: number) {
  if (candidates.length === 0) return new Set<string>();
  const db = await getDb();
  const slots = candidates.map((_, index) => `$${index + 2}`).join(", ");
  const rows = await db.query<{ username: string }>(
    `SELECT username FROM users WHERE id <> $1 AND username IN (${slots})`,
    [ownId ?? 0, ...candidates],
  );
  return new Set(rows.map((row) => row.username));
}

interface Profile {
  firstName: string;
  lastName: string;
  username: string;
  avatarUrl: string;
}

/** Null when the username was taken in the meantime. */
export async function saveProfile(id: number, profile: Profile) {
  const db = await getDb();
  try {
    const [row] = await db.query<UserRow>(
      "UPDATE users SET first_name = $2, last_name = $3, username = $4, avatar = $5 WHERE id = $1 RETURNING *",
      [id, profile.firstName, profile.lastName, profile.username, profile.avatarUrl],
    );
    return row ?? null;
  } catch (error) {
    if ((error as { code?: string }).code === "23505") return null; // unique_violation
    throw error;
  }
}

export async function saveSite(id: number, site: SiteTheme) {
  const db = await getDb();
  await db.query("UPDATE users SET site_color = $2, site_font = $3 WHERE id = $1", [id, site.color, site.font]);
}
