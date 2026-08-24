/**
 * Security & Input Sanitization Utility
 * Sanitizes user inputs against XSS and HTML injection vulnerabilities.
 */

export function sanitizeText(input: string | null | undefined): string {
  if (!input) return '';
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

export function sanitizeUsername(input: string): string {
  if (!input) return '';
  return input.trim().toLowerCase().replace(/^@/, '').replace(/[^a-z0-9_]/g, '');
}

export function sanitizePhoneDigits(input: string): string {
  if (!input) return '';
  return input.replace(/[^\d+]/g, '');
}
