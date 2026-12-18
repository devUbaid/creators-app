import { MINUTE, parseLocal } from "@/lib/time";
import type { UpcomingCall } from "@/types/bookings";

// join opens 10 min before the call
export const JOIN_WINDOW = 10 * MINUTE;

/** later → join (lobby open) → live (started) → ended. */
export type CallPhase = "later" | "join" | "live" | "ended";

export function callPhase(call: UpcomingCall, now: number): CallPhase {
  const start = parseLocal(call.start);
  if (now >= start + call.minutes * MINUTE) return "ended";
  if (now >= start) return "live";
  if (now >= start - JOIN_WINDOW) return "join";
  return "later";
}

export const activeCalls = (calls: UpcomingCall[], now: number) => calls.filter((call) => callPhase(call, now) !== "ended");

export const firstName = (name: string) => name.split(" ")[0];
