import { NextResponse } from "next/server";
import { z } from "zod";
import { normalizePhone } from "@/lib/phone";
import { fail, jsonRoute } from "@/lib/server/api";
import { demoConfig } from "@/lib/server/config";
import { createSession } from "@/lib/server/session";
import { findOrCreatePhoneUser, toAccount } from "@/lib/server/users";

const bodySchema = z.object({ phone: z.string().min(1).max(30), code: z.string().regex(/^\d{6}$/) });

/** Verifies the code (fixed in this demo, as no SMS is sent) and signs the number's account in. */
export const POST = jsonRoute(bodySchema, async ({ phone, code }) => {
  if (code !== demoConfig.otp) return fail("That code didn't match. Try again.", 401);
  const number = normalizePhone(phone);
  if (!number) return fail("Please enter a valid mobile number.", 422);
  const row = await findOrCreatePhoneUser(number);
  await createSession(row.id);
  return NextResponse.json(toAccount(row));
});
