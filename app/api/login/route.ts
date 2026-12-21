import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_MAX_AGE, isValidPassword, sessionToken } from "@/lib/auth";

function safePath(value: FormDataEntryValue | null): string {
  const v = typeof value === "string" ? value : "";
  return v.startsWith("/") && !v.startsWith("//") && !v.includes("\\") ? v : "/";
}

export async function POST(request: Request) {
  const form = await request.formData();
  const password = form.get("senha");
  const next = safePath(form.get("de"));
  const origin = new URL(request.url).origin;

  if (typeof password !== "string" || !isValidPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // freia tentativa em série
    const url = new URL("/login", origin);
    url.searchParams.set("erro", "1");
    if (next !== "/") url.searchParams.set("de", next);
    return NextResponse.redirect(url, 303);
  }

  const response = NextResponse.redirect(new URL(next, origin), 303);
  response.cookies.set(SESSION_COOKIE, sessionToken()!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
