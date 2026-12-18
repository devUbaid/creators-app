/**
 * The mock "now" used everywhere: Mon, Oct 5, 2026, 1:45 PM (local time). Calls and requests are seeded relative to it,
 * so the screens always match the frames ("Starts in 2h 15m", "Respond in 22h", ...). The demo panel can move it.
 */
export const DEMO_NOW = new Date(2026, 9, 5, 13, 45).getTime();

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
export { MINUTE, HOUR };

export const parseLocal = (iso: string) => new Date(iso).getTime();

const DAY_FMT = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" });
const TIME_FMT = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });

/** "Thu, Oct 8" */
export const formatDay = (ms: number) => DAY_FMT.format(ms);

/** "4:00 PM" */
export const formatTime = (ms: number) => TIME_FMT.format(ms);

/** "4:00 – 4:30 PM", or "11:30 AM – 12:00 PM" when the meridiem changes. */
export function formatRange(startMs: number, minutes: number) {
  const start = formatTime(startMs);
  const end = formatTime(startMs + minutes * MINUTE);
  const [startClock, startMeridiem] = start.split(" ");
  const endMeridiem = end.split(" ")[1];
  return startMeridiem === endMeridiem ? `${startClock} – ${end}` : `${start} – ${end}`;
}

/** "8 min", "2h 15m", "2d 4h". */
export function formatCountdown(ms: number) {
  const totalMinutes = Math.max(0, Math.ceil(ms / MINUTE));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (hours >= 24) return `${Math.floor(hours / 24)}d ${hours % 24}h`;
  return `${hours}h ${minutes}m`;
}

export const isSameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString();

/** "Today", or "Wed" etc. for the date tile. */
export function dayTileLabel(ms: number, now: number) {
  return isSameDay(ms, now) ? "TODAY" : new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(ms).toUpperCase();
}

/** "Today · 4:00 PM" / "Thu, Oct 8 · 4:00 PM" */
export const formatWhenShort = (ms: number, now: number) =>
  `${isSameDay(ms, now) ? "Today" : formatDay(ms)} · ${formatTime(ms)}`;

export const formatInr = (amount: number) => `₹${amount.toLocaleString("en-US")}`;
