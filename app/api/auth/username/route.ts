import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, jsonRoute } from "@/lib/server/api";
import { currentUser } from "@/lib/server/session";
import { takenUsernames } from "@/lib/server/users";
import { usernameCandidates, usernameFormatError } from "@/lib/username";

const bodySchema = z.object({
  username: z.string().max(100),
  firstName: z.string().max(100).default(""),
  lastName: z.string().max(100).default(""),
});

/** Is this username free? If not, suggests free ones built from the person's name. */
export const POST = jsonRoute(bodySchema, async (body) => {
  const username = body.username.trim().toLowerCase();
  const formatError = usernameFormatError(username);
  if (formatError) return fail(formatError, 422);
  const candidates = usernameCandidates(body.firstName || username, body.lastName).filter(
    (candidate) => candidate !== username && !usernameFormatError(candidate),
  );
  const taken = await takenUsernames([username, ...candidates], (await currentUser())?.id);
  const available = !taken.has(username);
  const suggestions = available ? [] : candidates.filter((candidate) => !taken.has(candidate)).slice(0, 3);
  return NextResponse.json({ available, suggestions });
});
