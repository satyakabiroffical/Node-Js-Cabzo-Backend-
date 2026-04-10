// middleware.js (root level)
import { NextResponse } from 'next/server'

export function middleware(request) {
  const token = request.cookies.get('coreToken')?.value
  const coreId = request.cookies.get('coreId')?.value
  const { pathname } = request.nextUrl

  console.log('Middleware: path =', pathname)

  // If visiting "/" and logged in → redirect to /dashboard
  if (pathname === '/' && token && coreId) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // If visiting /dashboard and not logged in → redirect to /auth/sign-in
  if (pathname.startsWith('/dashboard') && (!token || !coreId)) {
    const url = new URL('/auth/sign-in', request.url)
    url.searchParams.set('redirectTo', pathname)
    return NextResponse.redirect(url)
  }

  // If visiting /auth while logged in → redirect to /dashboard
  if (pathname.startsWith('/auth') && token && coreId) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/dashboard/:path*', '/auth/:path*'],
}
