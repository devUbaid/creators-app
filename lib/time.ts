// fixed demo date so the screens match the design
export const DEMO_NOW = new Date(2026, 9, 5, 13, 45).getTime();

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
export { MINUTE, HOUR };

export const parseLocal = (iso: string) => new Date(iso).getTime();

const DAY_FMT = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" });
const TIME_FMT = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });

export const formatDay = (ms: number) => DAY_FMT.format(ms);

export const formatTime = (ms: number) => TIME_FMT.format(ms);

export function formatRange(startMs: number, minutes: number) {
  const start = formatTime(startMs);
  const end = formatTime(startMs + minutes * MINUTE);
  const [startClock, startMeridiem] = start.split(" ");
  const endMeridiem = end.split(" ")[1];
  return startMeridiem === endMeridiem ? `${startClock} – ${end}` : `${start} – ${end}`;
}

export function formatCountdown(ms: number) {
  const totalMinutes = Math.max(0, Math.ceil(ms / MINUTE));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (hours >= 24) return `${Math.floor(hours / 24)}d ${hours % 24}h`;
  return `${hours}h ${minutes}m`;
}

export const isSameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString();

export function dayTileLabel(ms: number, now: number) {
  return isSameDay(ms, now) ? "TODAY" : new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(ms).toUpperCase();
}

export const formatWhenShort = (ms: number, now: number) =>
  `${isSameDay(ms, now) ? "Today" : formatDay(ms)} · ${formatTime(ms)}`;

export const formatInr = (amount: number) => `₹${amount.toLocaleString("en-US")}`;
