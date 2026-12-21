import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, isValidSession } from "@/lib/auth";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/login" || pathname === "/api/login") return NextResponse.next();
  if (isValidSession(request.cookies.get(SESSION_COOKIE)?.value)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  if (pathname !== "/") url.searchParams.set("de", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  // Tudo passa pela senha, inclusive os arquivos da marca. Ficam de fora só os arquivos internos do Next.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
