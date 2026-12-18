import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, jsonRoute } from "@/lib/server/api";
import { currentUser } from "@/lib/server/session";
import { saveProfile, toAccount } from "@/lib/server/users";
import { usernameFormatError } from "@/lib/username";

const bodySchema = z.object({
  firstName: z.string().trim().min(1).max(60),
  lastName: z.string().trim().min(1).max(60),
  username: z.string().trim().toLowerCase(),
  // The crop step produces a small JPEG; anything much larger did not come from it.
  avatarUrl: z.string().startsWith("data:image/jpeg;base64,").max(600_000),
});

/** 3f — saves the profile of the signed-in account. */
export const PUT = jsonRoute(bodySchema, async (profile) => {
  const account = await currentUser();
  if (!account) return fail("Your session has ended. Please start again.", 401);
  const formatError = usernameFormatError(profile.username);
  if (formatError) return fail(formatError, 422);
  const row = await saveProfile(account.id, profile);
  if (!row) return fail("This username is already taken.", 409);
  return NextResponse.json(toAccount(row));
});
