import { createHash } from "crypto";

export const ADMIN_SESSION_COOKIE = "beatriz_admin_session";

function getAdminEmail() {
  return process.env.ADMIN_EMAIL ?? "beatriz@admin.local";
}

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD ?? "beatriz123";
}

function getAdminSecret() {
  return process.env.ADMIN_SESSION_SECRET ?? "beatriz-admin-secret";
}

export function validateAdminCredentials(email: string, password: string) {
  return email === getAdminEmail() && password === getAdminPassword();
}

export function getAdminSessionToken() {
  return createHash("sha256")
    .update(`${getAdminEmail()}:${getAdminPassword()}:${getAdminSecret()}`)
    .digest("hex");
}

export function isValidAdminSession(sessionToken?: string | null) {
  if (!sessionToken) return false;
  return sessionToken === getAdminSessionToken();
}
