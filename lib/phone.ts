/** Formats an Indian mobile number as "+91 98765 43210"; anything else is shown as typed. */
export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const national = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 10 ? digits : null;
  return national ? `+91 ${national.slice(0, 5)} ${national.slice(5)}` : raw.trim();
}
