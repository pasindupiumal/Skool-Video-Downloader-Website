"use client";

const AUTH_HINT_COOKIE = "vss_signed_in";
const ONE_MONTH_SECONDS = 2592000;

/**
 * Lightweight non-sensitive cookie flag indicating the browser recently
 * signed in, so static pages can swap Login -> Dashboard without running SSR
 * or calling /api/auth/session for signed-out visitors.
 */
export function hasSignedInCookie(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie.split("; ").includes(`${AUTH_HINT_COOKIE}=1`);
}

export function markSignedInCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_HINT_COOKIE}=1; Path=/; Max-Age=${ONE_MONTH_SECONDS}; SameSite=Lax`;
}

export function clearSignedInCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = `${AUTH_HINT_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}
