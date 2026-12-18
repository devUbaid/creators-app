import { NextResponse } from "next/server";
import { z } from "zod";
import { SEED_REQUESTS, SEED_UPCOMING } from "@/features/bookings/seed";

const id = z.string().min(1);
const ids = z.array(id).min(1);

const bodySchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("accept"), id }),
  z.object({
    action: z.literal("decline"),
    id,
    reason: z.enum(["unavailable", "not-offered", "fully-booked", "other"]),
    message: z.string().max(300),
    sendLink: z.boolean(),
  }),
  z.object({ action: z.literal("cancel"), ids }),
  z.object({ action: z.literal("restore"), ids }),
]);

const requestIds = SEED_REQUESTS.map((item) => item.id);
/** Booked calls, including the ones an accepted request turns into. */
const callIds = [...SEED_UPCOMING.map((call) => call.id), ...requestIds.map((requestId) => `call-${requestId}`)];

/** Mock bookings: the demo creator's open requests and upcoming calls. */
export function GET() {
  return NextResponse.json({ requests: SEED_REQUESTS, upcoming: SEED_UPCOMING });
}

/** Checks an accept, decline, cancel or undo. Like availability, the result is kept in the browser, not here. */
export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const body = parsed.data;

  const known =
    body.action === "accept" || body.action === "decline"
      ? requestIds.includes(body.id)
      : body.ids.every((value) => (body.action === "cancel" ? callIds : [...callIds, ...requestIds]).includes(value));
  if (!known) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  return NextResponse.json({ ok: true });
}
