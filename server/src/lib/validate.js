// Small shared validation helpers, used across routes so the rules stay in one place.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const IATA_RE = /^[A-Za-z]{3}$/;

export function normalizeEmail(raw) {
  return typeof raw === 'string' ? raw.trim().toLowerCase() : '';
}

export function isValidEmail(raw) {
  const email = normalizeEmail(raw);
  // Cap length to avoid pathological inputs; 254 is the practical RFC limit.
  return email.length <= 254 && EMAIL_RE.test(email);
}
