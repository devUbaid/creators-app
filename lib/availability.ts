/** Availability model: weekly hours (minutes since midnight), unavailable days and booking rules. */

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export type DayName = (typeof DAYS)[number];

export interface TimeRange {
  /** Minutes since midnight. */
  from: number;
  to: number;
}

export interface DayHours {
  enabled: boolean;
  ranges: TimeRange[];
}

export interface UnavailableRange {
  id: string;
  /** Local ISO dates, inclusive: "2026-10-15". */
  start: string;
  end: string;
  note: string;
}

export interface BookingRules {
  breakMinutes: number;
  noticeHours: number;
  aheadDays: number;
}

export interface AvailabilityState {
  timezone: string;
  weekly: Record<DayName, DayHours>;
  unavailable: UnavailableRange[];
  rules: BookingRules;
}

export const RECOMMENDED_RULES: BookingRules = { breakMinutes: 15, noticeHours: 24, aheadDays: 30 };

export const TIMEZONES = [
  { value: "Asia/Kolkata", label: "Asia/Kolkata (IST)" },
  { value: "Asia/Dubai", label: "Asia/Dubai (GST)" },
  { value: "Asia/Singapore", label: "Asia/Singapore (SGT)" },
  { value: "Europe/London", label: "Europe/London (GMT)" },
  { value: "America/New_York", label: "America/New York (ET)" },
  { value: "America/Los_Angeles", label: "America/Los Angeles (PT)" },
];

const hm = (hours: number, minutes = 0) => hours * 60 + minutes;

export const SEED_AVAILABILITY: AvailabilityState = {
  timezone: "Asia/Kolkata",
  weekly: {
    Monday: { enabled: true, ranges: [{ from: hm(10), to: hm(13) }, { from: hm(15), to: hm(18) }] },
    Tuesday: { enabled: true, ranges: [{ from: hm(10), to: hm(13) }, { from: hm(14), to: hm(18) }] },
    Wednesday: { enabled: true, ranges: [{ from: hm(10), to: hm(18) }] },
    Thursday: { enabled: true, ranges: [{ from: hm(11), to: hm(13) }, { from: hm(14), to: hm(18) }] },
    Friday: { enabled: true, ranges: [{ from: hm(10), to: hm(16) }] },
    Saturday: { enabled: true, ranges: [{ from: hm(11), to: hm(14) }] },
    Sunday: { enabled: false, ranges: [] },
  },
  unavailable: [{ id: "unav-travel", start: "2026-10-15", end: "2026-10-18", note: "Travelling" }],
  rules: RECOMMENDED_RULES,
};

export const DEFAULT_RANGE: TimeRange = { from: hm(10), to: hm(18) };

/** 12:00 AM … 11:30 PM in 30-minute steps. */
export const TIME_STEPS = Array.from({ length: 48 }, (_, index) => index * 30);

export function formatMinutes(total: number) {
  const hours24 = Math.floor(total / 60) % 24;
  const minutes = total % 60;
  const meridiem = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(minutes).padStart(2, "0")} ${meridiem}`;
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both ends share the meridiem. */
export function formatRangeLabel(range: TimeRange) {
  const from = formatMinutes(range.from);
  const to = formatMinutes(range.to);
  const [fromClock, fromMeridiem] = from.split(" ");
  return fromMeridiem === to.split(" ")[1] ? `${fromClock} – ${to}` : `${from} – ${to}`;
}

export const sortRanges = (ranges: TimeRange[]) => [...ranges].sort((a, b) => a.from - b.from);

/** Comma separated summary used in the copy popover: "10:00 AM – 1:00 PM, 3:00 – 6:00 PM". */
export const summarizeDay = (day: DayHours) => day.ranges.map(formatRangeLabel).join(", ");

export function sameHours(a: DayHours, b: DayHours) {
  if (a.enabled !== b.enabled || a.ranges.length !== b.ranges.length) return false;
  return a.ranges.every((range, index) => range.from === b.ranges[index].from && range.to === b.ranges[index].to);
}

/** Is `minute` inside (or on the edge of) any range other than `ignoreIndex`? Used to grey out "In use" times. */
export function isMinuteInUse(ranges: TimeRange[], minute: number, ignoreIndex = -1) {
  return ranges.some((range, index) => index !== ignoreIndex && minute >= range.from && minute <= range.to);
}

/** Would [from, to] overlap one of the other ranges? */
export function overlapsOthers(ranges: TimeRange[], from: number, to: number, ignoreIndex = -1) {
  return ranges.some((range, index) => index !== ignoreIndex && from < range.to && to > range.from);
}

export const shortDay = (day: DayName) => day.slice(0, 3);

export const dayKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export const fromDayKey = (key: string) => {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
};

/** "Oct 15–18" (same month) or "Oct 30 – Nov 2". */
export function formatDateSpan(start: string, end: string) {
  const a = fromDayKey(start);
  const b = fromDayKey(end);
  const month = (date: Date) => date.toLocaleDateString("en-US", { month: "short" });
  if (start === end) return `${month(a)} ${a.getDate()}`;
  if (a.getMonth() === b.getMonth()) return `${month(a)} ${a.getDate()}–${b.getDate()}`;
  return `${month(a)} ${a.getDate()} – ${month(b)} ${b.getDate()}`;
}

export const cloneAvailability = (state: AvailabilityState): AvailabilityState => JSON.parse(JSON.stringify(state));
