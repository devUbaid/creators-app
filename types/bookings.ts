export type CallKind = "video" | "voice";

export interface BookingRequest {
  id: string;
  name: string;
  handle: string;
  context: string;
  fanSince: string;
  pronoun: "her" | "his" | "their";
  kind: CallKind;
  minutes: number;
  price: number;
  // local time, like 2026-10-08T16:00
  start: string;
  respondBy: string;
  message: string;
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
