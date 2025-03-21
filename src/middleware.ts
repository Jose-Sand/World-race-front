import { NextRequest, NextResponse } from 'next/server'
import { decrypt } from '@/app/lib/session'
import { cookies } from 'next/headers'

// 1. Specify protected and public routes
const protectedRoutes = ['/profile', '/success/[session]', '/details/[country]']
const publicRoutes = ['/auth/login', '/auth/signup', '/']

export async function middleware (req: NextRequest) {
  try {
    // 2. Check if the current route is protected or public
    const path = req.nextUrl.pathname
    console.log('path', path);
    if(path.includes('.pdf'))
      return NextResponse.next()
    const isProtectedRoute = protectedRoutes.includes(path)
    const isPublicRoute = publicRoutes.includes(path)

    // 3. Decrypt the session from the cookie
    const cookie = (await cookies()).get('session')?.value;
    if(isPublicRoute && !cookie){
      return NextResponse.next()
    } else if (isProtectedRoute && !cookie) {
      return NextResponse.redirect(new URL('/auth/login', req.nextUrl))
    }
    const session = await decrypt(cookie)

    // 4. Redirect to /login if the user is not authenticated
    if (isProtectedRoute && !session?.user_id) {
      return NextResponse.redirect(new URL('/auth/login', req.nextUrl))
    }

    // 5. Redirect to /dashboard if the user is authenticated
    if (
      isPublicRoute &&
      session?.user_id &&
      !req.nextUrl.pathname.startsWith('/')
    ) {
      return NextResponse.redirect(new URL('/', req.nextUrl))
    }
  } catch {
    (await cookies()).delete('session')
    return NextResponse.redirect(new URL('/auth/login', req.nextUrl))

  }
}

// Routes Middleware should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
