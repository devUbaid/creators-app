import { NextResponse } from "next/server";
import { z } from "zod";
import { demoConfig } from "@/lib/server/config";

const bodySchema = z.object({ email: z.email(), password: z.string().min(1) });

/** Mock login: only the demo account exists. */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { email, password } = parsed.data;
  if (email.toLowerCase() !== demoConfig.email || password !== demoConfig.password) {
    return NextResponse.json({ error: "Incorrect password. Try again or reset it." }, { status: 401 });
  }
  return NextResponse.json({
    user: { email: demoConfig.email, firstName: "Aanya", lastName: "Kapoor", username: demoConfig.takenUsername },
  });
}
