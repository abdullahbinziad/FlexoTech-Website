import { siteUrl } from '../lib/content';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
    ],
    ...(siteUrl ? { sitemap: new URL('/sitemap.xml', siteUrl).href } : {}),
  };
}
