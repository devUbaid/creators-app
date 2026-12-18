import type { BookingRequest, UpcomingCall } from "@/types/bookings";

export const SEED_REQUESTS: BookingRequest[] = [
  {
    id: "req-priya",
    name: "Priya Sharma",
    handle: "priya.wellness",
    context: "First-time booking",
    fanSince: "Aug 2026",
    pronoun: "her",
    kind: "video",
    minutes: 30,
    price: 1500,
    start: "2026-10-08T16:00",
    respondBy: "2026-10-06T11:45",
    message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit.",
    otherRequests: 1,
  },
  {
    id: "req-rohan",
    name: "Rohan Mehta",
    handle: "rohan.lifts",
    context: "Booked 2 calls before",
    fanSince: "Jun 2026",
    pronoun: "his",
    kind: "voice",
    minutes: 15,
    price: 800,
    start: "2026-10-09T11:00",
    respondBy: "2026-10-07T05:45",
    message: "Quick fitness Q&A, following up on your last reel.",
    otherRequests: 0,
  },
];

export const SEED_UPCOMING: UpcomingCall[] = [
  { id: "call-kabir", name: "Kabir Singh", kind: "video", minutes: 30, price: 1500, start: "2026-10-05T16:00" },
  { id: "call-ananya", name: "Ananya Rao", kind: "voice", minutes: 15, price: 800, start: "2026-10-07T18:00" },
  { id: "call-meera", name: "Meera Iyer", kind: "video", minutes: 30, price: 1500, start: "2026-10-10T12:00" },
];

/**
 * Calls booked further ahead, as listed in the C27 warning. They only feed that warning: the Upcoming list shows the
 * three calls its own frame draws.
 */
export const LATER_CALLS: UpcomingCall[] = [
  { id: "later-ananya", name: "Ananya Rao", kind: "voice", minutes: 15, price: 800, start: "2026-10-21T18:00" },
  { id: "later-mamaearth", name: "Mamaearth", kind: "video", minutes: 30, price: 1500, start: "2026-10-22T14:00" },
];

/** Portraits from the design file, keyed by name so accepted requests keep theirs. */
export const AVATARS: Record<string, string> = {
  "Priya Sharma": "/images/avatars/priya.png",
  "Rohan Mehta": "/images/avatars/rohan.png",
  "Kabir Singh": "/images/avatars/kabir.png",
  "Ananya Rao": "/images/avatars/ananya.png",
  "Meera Iyer": "/images/avatars/meera.png",
};

/** Brand-side numbers shown in the summary cards (brands are not part of the fan flow). */
export const BRAND_REQUESTS = 2;
export const BRAND_CALLS = 2;
