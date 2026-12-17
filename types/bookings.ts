export type CallKind = "video" | "voice";

export interface BookingRequest {
  id: string;
  name: string;
  /** Instagram-style handle, without "@". */
  handle: string;
  /** Short line after the handle, e.g. "First-time booking". */
  context: string;
  /** Month the fan joined, shown in the request drawer ("Fan since Aug 2026"). */
  fanSince: string;
  /** Pronoun used in copy such as "Priya gets her ₹1,500 back". */
  pronoun: "her" | "his" | "their";
  kind: CallKind;
  minutes: number;
  price: number;
  /** Local ISO date-time, e.g. "2026-10-08T16:00". */
  start: string;
  /** Local ISO date-time the request expires if unanswered. */
  respondBy: string;
  message: string;
  /** Number of other requests competing for the same slot. */
  otherRequests: number;
}

export interface UpcomingCall {
  id: string;
  name: string;
  kind: CallKind;
  minutes: number;
  price: number;
  start: string;
}

export type DeclineReason = "unavailable" | "not-offered" | "fully-booked" | "other";
