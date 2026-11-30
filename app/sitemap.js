import { entryPath, getEntries, usedCategories, categoryPath, pageCount } from '@/lib/articles';
import { industries, industryUrl, services, serviceUrl, siteUrl } from '@/lib/content';
import { localize } from '@/lib/i18n';

export const dynamic = 'force-static';

// Every page is listed in English and Bangla, each with hreflang alternates.
export default function sitemap() {
  if (!siteUrl) return [];
  const articles = [...getEntries('insights', 'en'), ...getEntries('work', 'en')];
  const newest = articles[0]?.updated;
  const pages = [
    ['/', newest, 1],
    ['/services/', undefined, 0.8], ['/industries/', undefined, 0.8], ['/hire/', undefined, 0.6],
    ['/work/', undefined, 0.6], ['/about/', undefined, 0.6], ['/contact/', undefined, 0.6],
    ['/insights/', newest, 0.8],
    ...services('en').map((service) => [serviceUrl('en', service), undefined, 0.9]),
    ...industries('en').map((industry) => [industryUrl('en', industry), undefined, 0.8]),
    ...usedCategories().map((category) => [categoryPath(category), undefined, 0.5]),
    ...Array.from({ length: pageCount(getEntries('insights', 'en').length) - 1 }, (_, i) => ['/insights/page/' + (i + 2) + '/', undefined, 0.3]),
    ...articles.map((entry) => [entryPath(entry), entry.updated, 0.7]),
  ];
  const absolute = (path) => new URL(path, siteUrl).href;
  return pages.flatMap(([path, lastModified, priority]) => {
    const languages = { en: absolute(path), bn: absolute(localize('bn', path)), 'x-default': absolute(path) };
    const common = { alternates: { languages }, priority, ...(lastModified ? { lastModified } : {}) };
    return [{ url: languages.en, ...common }, { url: languages.bn, ...common }];
  });
}
