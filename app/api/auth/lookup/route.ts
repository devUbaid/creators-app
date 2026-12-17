import { NextResponse } from "next/server";
import { z } from "zod";
import { demoConfig } from "@/lib/server/config";

const bodySchema = z.object({ email: z.email() });

/** Mock: tells the client whether an email already has an account (-> 3b) or is new (-> 3c). */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const exists = parsed.data.email.toLowerCase() === demoConfig.email;
  return NextResponse.json({ exists });
}
