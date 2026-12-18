import { NextResponse } from "next/server";
import { z } from "zod";

const MAX_BYTES = 5 * 1024 * 1024;
const bodySchema = z.object({ fileName: z.string(), size: z.number().nonnegative(), type: z.string() });

// file names with "fail" get rejected, to test the error state
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { fileName, size, type } = parsed.data;
  if (!["image/png", "image/jpeg"].includes(type) || size > MAX_BYTES) {
    return NextResponse.json({ error: "Please use a PNG or JPG under 5MB." }, { status: 422 });
  }
  if (/fail/i.test(fileName)) {
    return NextResponse.json({ error: "Upload failed. Check your connection and try again." }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
