import { NextResponse } from "next/server";
import { z } from "zod";
import { DAYS, SEED_AVAILABILITY, TIMEZONES, type DayName } from "@/lib/availability";

const minute = z.number().int().min(0).max(1440);
const range = z.object({ from: minute, to: minute }).refine((value) => value.to > value.from, "A time range must end after it starts.");
const day = z
  .object({ enabled: z.boolean(), ranges: z.array(range) })
  .refine(
    ({ ranges }) => ranges.every((a, i) => ranges.every((b, j) => i === j || a.from >= b.to || b.from >= a.to)),
    "Time ranges must not overlap.",
  );
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const bodySchema = z.object({
  timezone: z.enum(TIMEZONES.map((zone) => zone.value)),
  weekly: z.object(Object.fromEntries(DAYS.map((name) => [name, day])) as Record<DayName, typeof day>),
  unavailable: z.array(
    z
      .object({ id: z.string().min(1), start: date, end: date, note: z.string().max(60) })
      .refine((value) => value.end >= value.start, "The last day must not be before the first."),
  ),
  rules: z.object({
    breakMinutes: z.number().int().min(0),
    noticeHours: z.number().int().min(0),
    aheadDays: z.number().int().min(1),
  }),
});

/** Mock availability: the starting hours, days off and booking rules of the demo creator. */
export function GET() {
  return NextResponse.json(SEED_AVAILABILITY);
}

/**
 * Validates a save and echoes it back. Nothing is stored on the server (no database): the browser keeps the saved
 * copy, so one visitor of the live demo never sees another's hours.
 */
export async function PUT(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 422 });
  return NextResponse.json(parsed.data);
}
