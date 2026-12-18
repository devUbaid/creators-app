import { NextResponse } from "next/server";
import { z } from "zod";
import { fail, jsonRoute } from "@/lib/server/api";
import { findUserByEmail } from "@/lib/server/users";

const handle = jsonRoute(z.object({ email: z.email() }), async ({ email }) =>
  NextResponse.json({ exists: Boolean(await findUserByEmail(email)) }),
);

export async function POST(request: Request) {
  return handle(request).then((response) =>
    response.status === 400 ? fail("Please enter a valid email address.", 400) : response,
  );
}
