import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";

const COOKIE = "bph_staff";
const MAX_AGE = 60 * 60 * 12;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_TRIES = 8;

/**
 * Public local-development default. Used only when ADMIN_PASSWORD is unset
 * and NODE_ENV is not production. Production never accepts this value.
 * Documented in README.md. Not a production password.
 */
const LOCAL_DEV_PASSWORD = "showroom-dev";

const attempts = new Map<string, { count: number; resetAt: number }>();

export function adminPassword(): string | null {
  const fromEnv = process.env.ADMIN_PASSWORD?.trim() ?? "";
  if (fromEnv !== "") return fromEnv;
  if (process.env.NODE_ENV !== "production") return LOCAL_DEV_PASSWORD;
  return null;
}

export function adminConfigured(): boolean {
  return adminPassword() !== null;
}

export async function isAdmin(): Promise<boolean> {
  const password = adminPassword();
  if (!password) return false;
  const jar = await cookies();
  const given = jar.get(COOKIE)?.value ?? "";
  if (given.length === 0 || given.length > 128) return false;
  return sameSecret(given, sessionToken(password));
}

export async function clientKey(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const real = h.get("x-real-ip")?.trim() ?? "";
  return (forwarded || real || "local").slice(0, 80);
}

export function loginBlocked(key: string): boolean {
  const row = attempts.get(key);
  if (!row || row.resetAt < Date.now()) return false;
  return row.count >= MAX_TRIES;
}

export async function loginWithPassword(
  password: string,
  key: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const expected = adminPassword();
  if (!expected) return { ok: false, error: "This panel is locked until ADMIN_PASSWORD is set." };
  if (loginBlocked(key)) return { ok: false, error: "Too many tries. Wait a few minutes." };
  if (password.length === 0 || password.length > 200 || !sameSecret(password, expected)) {
    registerFailure(key);
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { ok: false, error: "Wrong password." };
  }
  attempts.delete(key);
  const jar = await cookies();
  jar.set(COOKIE, sessionToken(expected), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  return { ok: true };
}

export async function logoutAdmin(): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

function sessionToken(password: string): string {
  return createHmac("sha256", password).update("biswajit-power-hub-admin-v1").digest("hex");
}

function sameSecret(input: string, expected: string): boolean {
  const left = createHash("sha256").update(input).digest();
  const right = createHash("sha256").update(expected).digest();
  return timingSafeEqual(left, right);
}

function registerFailure(key: string): void {
  const now = Date.now();
  const current = attempts.get(key);
  if (!current || current.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    current.count += 1;
  }
  if (attempts.size > 200) {
    const oldest = attempts.keys().next().value;
    if (oldest) attempts.delete(oldest);
  }
}
