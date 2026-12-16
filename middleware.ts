import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ใช้ includes แทน endsWith เพราะ session คุกกี้ขนาดใหญ่จะถูกตัดเป็นหลายส่วน
  // เช่น "sb-xxx-auth-token.0", "sb-xxx-auth-token.1" ซึ่ง endsWith("-auth-token")
  // จะจับไม่ได้ ทำให้คนที่ล็อกอินอยู่โดนเด้งกลับไปหน้า login
  const hasCookie = request.cookies.getAll().some(
    (c) => c.name.startsWith("sb-") && c.name.includes("-auth-token")
  );

  if (!hasCookie && pathname !== "/login" && pathname !== "/signup") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (hasCookie && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};