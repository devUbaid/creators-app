import { NextResponse } from "next/server";
import { z } from "zod";
import { isStrongPassword, PASSWORD_RULE_MESSAGE } from "@/lib/password";
import { demoConfig } from "@/lib/server/config";

const bodySchema = z.object({ email: z.email(), password: z.string() });

/** Mock sign-up: validates the password rule and rejects the email that already has an account. */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (!isStrongPassword(parsed.data.password)) {
    return NextResponse.json({ error: PASSWORD_RULE_MESSAGE }, { status: 422 });
  }
  if (parsed.data.email.toLowerCase() === demoConfig.email) {
    return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
