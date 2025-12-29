import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  // Since localStorage is client-only, we'll allow access and validate on the client side

  if (
    request.nextUrl.pathname === "/admin/dashboard" ||
    (request.nextUrl.pathname.startsWith("/admin/dashboard") && !request.nextUrl.pathname.startsWith("/admin/login"))
  ) {
    // Let the client handle authentication with localStorage
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}
