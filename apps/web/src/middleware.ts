import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ORGANIZER_ROLES = [
  'SUPER_ADMIN',
  'ORGANIZER',
  'EVENT_MANAGER',
  'FINANCE_STAFF',
  'CATALOGUE_MANAGER',
];

function getDefaultPortal(roles: string[]): string {
  if (roles.some((r) => ORGANIZER_ROLES.includes(r))) {
    return '/organizer/dashboard';
  }
  if (roles.includes('VENDOR')) {
    return '/vendor/dashboard';
  }
  return '/customer/dashboard';
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get('accessToken')?.value;
  const userRolesRaw = request.cookies.get('userRoles')?.value;

  let roles: string[] = [];
  if (userRolesRaw) {
    try {
      const parsed = JSON.parse(userRolesRaw);
      if (Array.isArray(parsed)) {
        roles = parsed;
      }
    } catch {
      roles = [];
    }
  }

  const isOrganizerRoute = pathname.startsWith('/organizer');
  const isVendorRoute = pathname.startsWith('/vendor');
  const isCustomerRoute = pathname.startsWith('/customer');
  const isProtectedRoute = isOrganizerRoute || isVendorRoute || isCustomerRoute;

  if (isProtectedRoute && !accessToken) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isProtectedRoute && accessToken) {
    if (isOrganizerRoute && !roles.some((r) => ORGANIZER_ROLES.includes(r))) {
      return NextResponse.redirect(new URL(getDefaultPortal(roles), request.url));
    }
    if (isVendorRoute && !roles.includes('VENDOR')) {
      return NextResponse.redirect(new URL(getDefaultPortal(roles), request.url));
    }
    if (isCustomerRoute && !roles.includes('CUSTOMER')) {
      return NextResponse.redirect(new URL(getDefaultPortal(roles), request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/organizer/:path*',
    '/vendor/:path*',
    '/customer/:path*',
  ],
};
