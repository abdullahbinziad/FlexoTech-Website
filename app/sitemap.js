import { guides, guideUrl, industries, industryUrl, services, serviceUrl, siteUrl } from '@/lib/content';
import { localize } from '@/lib/i18n';

export const dynamic = 'force-static';

// Every page is listed in English and Bangla, each with hreflang alternates.
export default function sitemap() {
  if (!siteUrl) return [];
  const paths = [
    '/', '/services/', '/industries/', '/hire/', '/work/', '/about/', '/insights/', '/contact/',
    ...services('en').map((service) => serviceUrl('en', service)),
    ...industries('en').map((industry) => industryUrl('en', industry)),
    ...guides('en').map((guide) => guideUrl('en', guide)),
  ];
  const absolute = (path) => new URL(path, siteUrl).href;
  return paths.flatMap((path) => {
    const languages = { en: absolute(path), bn: absolute(localize('bn', path)), 'x-default': absolute(path) };
    return [
      { url: languages.en, alternates: { languages }, priority: path === '/' ? 1 : 0.7 },
      { url: languages.bn, alternates: { languages }, priority: path === '/' ? 1 : 0.7 },
    ];
  });
}
