import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, jsonRoute } from "@/lib/server/api";
import { verifyPassword } from "@/lib/server/password";
import { createSession } from "@/lib/server/session";
import { findUserByEmail, toAccount } from "@/lib/server/users";

const bodySchema = z.object({ email: z.email(), password: z.string().min(1).max(200) });

export const POST = jsonRoute(bodySchema, async ({ email, password }) => {
  const row = await findUserByEmail(email);
  if (!row?.password_hash || !(await verifyPassword(password, row.password_hash))) {
    return fail("Incorrect password. Try again or reset it.", 401);
  }
  await createSession(row.id);
  return NextResponse.json(toAccount(row));
});
