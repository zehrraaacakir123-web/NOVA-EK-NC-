import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. i18n Routing Placeholder (e.g. redirect to /tr/...)
  // 2. Auth Guard Placeholder: Check generic session token
  
  const token = request.cookies.get('app-session');
  
  // Örnek: Admin rotalarını koruma
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // 3. Rate limiting logiği (Upstash Redis vb.) buraya eklenebilir.
  // 4. Güvenlik başlıkları (Security headers) eklenebilir.
  const response = NextResponse.next();
  response.headers.set('x-xss-protection', '1; mode=block');
  response.headers.set('x-frame-options', 'SAMEORIGIN');

  return response;
}

// Hangi yollarda middleware'in çalışacağını belirler
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
