export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const national = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 10 ? digits : null;
  return national ? `+91 ${national.slice(0, 5)} ${national.slice(5)}` : raw.trim();
}

// +91 98765-43210 and 9876543210 are the same number
export function normalizePhone(raw: string): string | null {
  const compact = raw.replace(/[\s-]/g, "");
  if (!/^\+?\d{10,13}$/.test(compact)) return null;
  if (compact.startsWith("+")) return compact;
  return compact.length === 10 ? `+91${compact}` : `+${compact}`;
}
