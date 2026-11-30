import { guides, guideUrl, industries, industryUrl, services, serviceUrl, siteUrl } from '../lib/content';

export const dynamic = 'force-static';

export default function sitemap() {
  if (!siteUrl) return [];
  return [
    '/', '/services/', '/industries/', '/hire/', '/about/', '/insights/', '/contact/',
    ...services.map(serviceUrl), ...industries.map(([name]) => industryUrl(name)), ...guides.map(guideUrl),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
