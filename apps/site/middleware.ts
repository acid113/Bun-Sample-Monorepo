import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  // Protect /dashboard route
  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    // Check for Better Auth session cookie
    const cookieHeader = request.headers.get("cookie");
    
    // Extract session token from cookies
    const hasSessionToken = cookieHeader?.includes("better-auth.session_token");

    // If no session cookie, redirect to login
    if (!hasSessionToken) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Session cookie exists, allow access
    // Note: Actual session validation happens in the page/route handlers
    return NextResponse.next();
  }

  // Allow all other routes
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};

