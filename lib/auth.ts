import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "tacito_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 dias

function env(name: string): string | null {
  const v = process.env[name];
  return v && v.length > 0 ? v : null;
}

/** Token da sessão. Muda quando a senha ou o segredo mudam, o que derruba as sessões antigas. */
export function sessionToken(): string | null {
  const password = env("SITE_PASSWORD");
  const secret = env("AUTH_SECRET");
  if (!password || !secret) return null; // sem configuração, ninguém entra
  return createHmac("sha256", secret).update(`tacito-session-v1:${password}`).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function isValidPassword(input: string): boolean {
  const password = env("SITE_PASSWORD");
  if (!password || !env("AUTH_SECRET")) return false;
  return safeEqual(input, password);
}

export function isValidSession(cookieValue: string | undefined): boolean {
  const token = sessionToken();
  if (!token || !cookieValue) return false;
  return safeEqual(cookieValue, token);
}

/** Confere a sessão dentro de uma rota. O proxy já barra antes; esta é a segunda tranca. */
export async function temSessao(): Promise<boolean> {
  const { cookies } = await import("next/headers");
  return isValidSession((await cookies()).get(SESSION_COOKIE)?.value);
}
