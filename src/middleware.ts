import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const userCookie = request.cookies.get('user');
  const { pathname } = request.nextUrl;

  const authenticatedRoutes = ['/patient/dashboard', '/doctor/dashboard', '/book-appointment'];
  const unauthenticatedRoutes = ['/login', '/register'];

  let user = null;
  if (userCookie) {
    try {
      user = JSON.parse(userCookie.value);
    } catch (e) {
      // Invalid cookie, treat as unauthenticated
    }
  }

  // If user is authenticated
  if (user) {
    // Redirect from login/register to their dashboard
    if (unauthenticatedRoutes.includes(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = user.role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard';
      return NextResponse.redirect(url);
    }

    // Prevent wrong role access
    if (pathname.startsWith('/patient') && user.role !== 'patient') {
      const url = request.nextUrl.clone();
      url.pathname = '/doctor/dashboard';
      return NextResponse.redirect(url);
    }
    if (pathname.startsWith('/doctor') && user.role !== 'doctor') {
      const url = request.nextUrl.clone();
      url.pathname = '/patient/dashboard';
      return NextResponse.redirect(url);
    }
  } else {
    // If user is not authenticated and trying to access a protected route
    if (authenticatedRoutes.some(route => pathname.startsWith(route))) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('redirect_to', pathname);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/patient/:path*', '/doctor/:path*', '/book-appointment', '/login', '/register'],
};
