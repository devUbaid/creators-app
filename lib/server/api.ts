import { NextResponse } from "next/server";
import type { z } from "zod";

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/**
 * A JSON route handler: validates the body against `schema` and turns an unexpected error (for example the database
 * being unreachable) into a plain 500 instead of leaking it to the browser.
 */
export function jsonRoute<Schema extends z.ZodType>(schema: Schema, handle: (body: z.infer<Schema>) => Promise<Response>) {
  return async (request: Request) => {
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail("Invalid request.", 400);
    try {
      return await handle(parsed.data);
    } catch (error) {
      console.error(error);
      return fail("Something went wrong. Please try again.", 500);
    }
  };
}
