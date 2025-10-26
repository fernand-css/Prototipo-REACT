import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Get auth data from cookies or headers (since we can't access localStorage in middleware)
  // For this simple implementation, we'll let the client-side handle redirects
  // But we can add basic path protection here

  // Allow access to login page
  if (pathname === "/login") {
    return NextResponse.next()
  }

  // Redirect root to login
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
