import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// فقط این صفحه‌ها نیاز به لاگین دارند
const protectedRoutes = ["/dashboard", "/profile", "/settings"];

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const isProtectedRoute = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  // فقط اگر داشبورد/پروفایل/تنظیمات را خواست
  // و توکن نداشت، برود صفحه لاگین
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/settings/:path*"],
};
