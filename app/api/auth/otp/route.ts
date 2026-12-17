import { NextResponse } from "next/server";
import { z } from "zod";
import { demoConfig } from "@/lib/server/config";

const bodySchema = z.object({ phone: z.string().min(1), code: z.string().regex(/^\d{6}$/) });

/** Mock OTP check: only the demo code (123456 by default) is accepted. */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (parsed.data.code !== demoConfig.otp) {
    return NextResponse.json({ error: "That code didn't match. Try again." }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}
