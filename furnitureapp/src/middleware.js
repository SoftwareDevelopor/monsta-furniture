import { NextResponse } from 'next/server'

export default function middleware(request) {
    const { pathname } = request.nextUrl
    const isUser = request.cookies.get('token')?.value

    if (!isUser && !pathname.startsWith('/login-register')) {
        return NextResponse.redirect(new URL('/login-register', request.url))
    }

    else if (isUser && pathname.startsWith('/login-register')) {
        return NextResponse.redirect(new URL('/', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.).*)'],
}
