import { NextResponse } from "next/server";
import { fail } from "@/lib/server/api";
import { endSession } from "@/lib/server/session";

export async function POST() {
  try {
    await endSession();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return fail("Something went wrong. Please try again.", 500);
  }
}
