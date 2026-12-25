import "server-only";
import { cookies } from "next/headers";
import crypto from "crypto";

export const ADMIN_COOKIE = "sb_admin";

export function adminToken(): string {
  const pw = process.env.ADMIN_PASSWORD || "";
  return crypto.createHash("sha256").update("sarkaribima:" + pw).digest("hex");
}

export function isAdmin(): boolean {
  if (!process.env.ADMIN_PASSWORD) return false;
  return cookies().get(ADMIN_COOKIE)?.value === adminToken();
}
