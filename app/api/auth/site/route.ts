import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, jsonRoute } from "@/lib/server/api";
import { currentUser } from "@/lib/server/session";
import { saveSite } from "@/lib/server/users";

const bodySchema = z.object({
  color: z.enum(["purple", "charcoal", "orange", "red"]),
  font: z.enum(["geist", "figtree", "dm-sans", "urbanist"]),
});

/** 3g — saves the colour and font picked for the account's website. */
export const PUT = jsonRoute(bodySchema, async (site) => {
  const account = await currentUser();
  if (!account) return fail("Your session has ended. Please log in again.", 401);
  await saveSite(account.id, site);
  return NextResponse.json({ ok: true });
});
