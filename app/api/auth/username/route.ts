import { NextResponse } from "next/server";
import { z } from "zod";
import { demoConfig } from "@/lib/server/config";
import { usernameCandidates, usernameFormatError } from "@/lib/username";

const bodySchema = z.object({
  username: z.string(),
  firstName: z.string().default(""),
  lastName: z.string().default(""),
});

/** Mock availability check: only the demo username ("aanya") is taken. */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const username = parsed.data.username.trim().toLowerCase();
  const formatError = usernameFormatError(username);
  if (formatError) return NextResponse.json({ error: formatError }, { status: 422 });
  const available = username !== demoConfig.takenUsername;
  const suggestions = available
    ? []
    : usernameCandidates(parsed.data.firstName || username, parsed.data.lastName)
        .filter((candidate) => candidate !== demoConfig.takenUsername && !usernameFormatError(candidate))
        .slice(0, 3);
  return NextResponse.json({ available, suggestions });
}
