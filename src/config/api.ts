/**
 * Backend API endpoints — safe to import from server AND client
 * components (no other imports in this module).
 */

function normalizeApiBase(raw?: string): string {
  const fallback = "https://api.xpay.expert/api/v1";
  if (!raw || !raw.trim()) return fallback;
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (trimmed.endsWith("/api/v1")) return trimmed;
  if (trimmed.endsWith("/api")) return `${trimmed}/v1`;
  return `${trimmed}/api/v1`;
}

export const API_BASE_URL = normalizeApiBase(process.env.NEXT_PUBLIC_API_URL);

// Domain root of the backend API (no path suffixes).
export const API_DOMAIN = (() => {
  try {
    return new URL(API_BASE_URL).origin;
  } catch {
    return "https://api.xpay.expert";
  }
})();
