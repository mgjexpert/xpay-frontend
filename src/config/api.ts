/**
 * Backend API endpoints — safe to import from server AND client
 * components (no other imports in this module).
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8084/api/v1";

// Domain root of the backend API (no path suffixes).
// Derived from NEXT_PUBLIC_API_URL so docs and snippets always show
// the deployment's real endpoint.
export const API_DOMAIN = (() => {
  try {
    return new URL(API_BASE_URL).origin;
  } catch {
    return "http://localhost:8084";
  }
})();
