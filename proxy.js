import { NextResponse } from 'next/server';

// English pages live at the root (/services/), Bangla pages under /bn.
// Both are built from app/[lang]; this proxy maps root URLs to /en internally.
//
// First-time visitors from Bangladesh are sent to the Bangla page. Anyone who
// picks a language with the switcher gets a cookie, and that choice wins.
// Search engines and other bots are never redirected, so both versions are
// crawled and indexed on their own URLs (linked with hreflang).

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview|lighthouse|pagespeed|headless/i;

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // /en/... is never shown in the address bar: send it to the root URL.
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }

  if (pathname === '/bn' || pathname.startsWith('/bn/')) return NextResponse.next();

  const choice = request.cookies.get('lang')?.value;
  const country = request.headers.get('x-vercel-ip-country');
  const isBot = BOT.test(request.headers.get('user-agent') ?? '');
  const wantsBangla = choice === 'bn' || (!choice && !isBot && country === 'BD');

  if (wantsBangla) {
    const url = request.nextUrl.clone();
    url.pathname = '/bn' + pathname;
    // 307 keeps the redirect out of search engine and browser caches.
    return NextResponse.redirect(url, 307);
  }

  const url = request.nextUrl.clone();
  url.pathname = '/en' + pathname;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals and files with an extension (images, sitemap.xml, robots.txt, llms.txt, icon.svg).
  matcher: ['/((?!_next/|api/|.*\\.[a-z0-9]+$).*)'],
};
