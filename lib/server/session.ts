import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { getDb } from "./db";
import type { UserRow } from "./users";

const COOKIE = "creators_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

// Only a hash of the token is stored, so a copy of the table cannot be used to sign in.
const digest = (token: string) => createHash("sha256").update(token).digest("hex");

/** Signs the visitor in: a random token in an httpOnly cookie, and its hash in the sessions table. */
export async function createSession(userId: number) {
  const db = await getDb();
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + MAX_AGE_SECONDS * 1000);
  await db.query("DELETE FROM sessions WHERE expires_at < now()");
  await db.query("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)", [
    digest(token),
    userId,
    expires.toISOString(),
  ]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: (await headers()).get("x-forwarded-proto") === "https",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function currentUser(): Promise<UserRow | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const db = await getDb();
  const [row] = await db.query<UserRow>(
    "SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE token_hash = $1 AND expires_at > now()",
    [digest(token)],
  );
  return row ?? null;
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return;
  const db = await getDb();
  await db.query("DELETE FROM sessions WHERE token_hash = $1", [digest(token)]);
  jar.delete(COOKIE);
}
