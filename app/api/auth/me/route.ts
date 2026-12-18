import { NextResponse } from "next/server";
import { fail } from "@/lib/server/api";
import { currentUser } from "@/lib/server/session";
import { toAccount } from "@/lib/server/users";

/** The account behind the session cookie. */
export async function GET() {
  try {
    const row = await currentUser();
    return row ? NextResponse.json(toAccount(row)) : fail("Not signed in.", 401);
  } catch (error) {
    console.error(error);
    return fail("Something went wrong. Please try again.", 500);
  }
}
