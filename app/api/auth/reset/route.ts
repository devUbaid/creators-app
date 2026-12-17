import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({ email: z.email() });

/** Mock "send reset link": always succeeds (no email is sent). */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
