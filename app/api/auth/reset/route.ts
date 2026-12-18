import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({ email: z.email() });

// no email service yet, just returns ok
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
