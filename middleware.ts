export const runtime = 'nodejs'; // Force Node.js runtime for Prisma compatibility

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from './lib/auth';

// Public paths that don't require authentication
const publicPaths = ['/', '/login', '/register'];

// Auth paths that should redirect to dashboard if already authenticated
const authPaths = ['/login', '/register'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Always allow API routes and static files
  if (pathname.startsWith('/api') || pathname.startsWith('/_next')) {
    return NextResponse.next();
  }

  // Check authentication with error handling
  let session;
  try {
    session = await auth.api.getSession({
      headers: request.headers,
    });
  } catch (error) {
    // If session check fails, treat as unauthenticated
    console.error('Session check failed:', error);
    session = null;
  }

  // If user is authenticated and trying to access auth pages, redirect to dashboard
  if (session && authPaths.includes(pathname)) {
    return NextResponse.redirect(new URL('/dashboard/animals', request.url));
  }

  // If user is NOT authenticated and trying to access protected routes
  if (!session && !publicPaths.includes(pathname)) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
