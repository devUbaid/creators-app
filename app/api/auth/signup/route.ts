import { NextResponse } from "next/server";
import { z } from "zod";
import { isStrongPassword, PASSWORD_RULE_MESSAGE } from "@/lib/password";
import { fail, jsonRoute } from "@/lib/server/api";
import { hashPassword } from "@/lib/server/password";
import { createSession } from "@/lib/server/session";
import { createEmailUser } from "@/lib/server/users";

const bodySchema = z.object({ email: z.email(), password: z.string().max(200) });

/** Creates the account and signs it in; the profile step then fills in the name, username and photo. */
export const POST = jsonRoute(bodySchema, async ({ email, password }) => {
  if (!isStrongPassword(password)) return fail(PASSWORD_RULE_MESSAGE, 422);
  const row = await createEmailUser(email, await hashPassword(password));
  if (!row) return fail("An account with this email already exists.", 409);
  await createSession(row.id);
  return NextResponse.json({ ok: true }, { status: 201 });
});
