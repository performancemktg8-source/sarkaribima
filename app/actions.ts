"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getSiteContent, saveSiteContent, insertLead, listLeads, Lead } from "@/lib/db";
import { isAdmin, adminToken, ADMIN_COOKIE } from "@/lib/auth";
import { SiteContent } from "@/lib/content";

export async function submitLead(data: { name: string; phone: string; city: string; product: string }) {
  const name = (data.name || "").trim();
  const phone = (data.phone || "").replace(/\D/g, "");
  if (!name || phone.length !== 10) return { ok: false, error: "Please enter a name and valid 10-digit mobile." };
  try {
    await insertLead({ name, phone, city: (data.city || "").trim(), product: data.product || "" });
    return { ok: true };
  } catch {
    // Still thank the user even if storage isn't configured yet.
    return { ok: true };
  }
}

export async function login(password: string) {
  if (!process.env.ADMIN_PASSWORD) return { ok: false, error: "Admin password is not set on the server (ADMIN_PASSWORD)." };
  if (password !== process.env.ADMIN_PASSWORD) return { ok: false, error: "Wrong password." };
  cookies().set(ADMIN_COOKIE, adminToken(), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return { ok: true };
}

export async function logout() {
  cookies().delete(ADMIN_COOKIE);
  return { ok: true };
}

export async function loadAdminData(): Promise<{ ok: boolean; content?: SiteContent; leads?: Lead[]; error?: string }> {
  if (!isAdmin()) return { ok: false, error: "Not signed in" };
  const [content, leads] = await Promise.all([getSiteContent(), listLeads()]);
  return { ok: true, content, leads };
}

export async function saveContent(content: SiteContent) {
  if (!isAdmin()) return { ok: false, error: "Not authorized" };
  try {
    await saveSiteContent(content);
    revalidatePath("/", "layout"); // changes go live immediately
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}
