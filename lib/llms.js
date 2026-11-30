import { entryUrl, getEntries } from './articles';
import { industries, industryUrl, services, serviceUrl, siteUrl } from './content';
import { getDictionary } from './dictionary';
import { localize } from './i18n';

const absolute = (path) => (siteUrl ? new URL(path, siteUrl).href : path);
const link = (label, path, description) => `- [${label}](${absolute(path)})${description ? ': ' + description : ''}`;

const intro = {
  en: [
    '# Belful Technologies',
    '',
    '> Belful Technologies (বেলফুল টেকনোলজিস) is a website, software, and IT solutions company in Bangladesh and part of Belful Group. It builds business websites, e-commerce stores, custom software, mobile apps, and AI automation for Bangladeshi businesses and international teams. The site is available in English (root URLs) and Bangla (under /bn/).',
  ],
  bn: [
    '# বেলফুল টেকনোলজিস (Belful Technologies)',
    '',
    '> বেলফুল টেকনোলজিস বেলফুল গ্রুপের একটি প্রতিষ্ঠান। বাংলাদেশের ব্যবসাপ্রতিষ্ঠানের জন্য বিজনেস ওয়েবসাইট, ই-কমার্স, কাস্টম সফটওয়্যার, মোবাইল অ্যাপ আর AI অটোমেশন তৈরি করে। ইংরেজি সংস্করণ: ' + absolute('/llms.txt'),
  ],
};

// A plain-text map of the site for AI assistants (https://llmstxt.org).
export function llmsIndex(lang) {
  const t = getDictionary(lang);
  const articles = getEntries('insights', lang);
  const work = getEntries('work', lang);
  return [
    ...intro[lang],
    '',
    '## ' + t.pages.services[0],
    '',
    ...services(lang).map((service) => link(service.title, serviceUrl(lang, service), service.summary)),
    '',
    '## ' + t.pages.industries[0],
    '',
    ...industries(lang).map((industry) => link(industry.name, industryUrl(lang, industry), industry.summary)),
    ...(work.length ? ['', '## ' + t.pages.work[0], '', ...work.map((entry) => link(entry.title, entryUrl(entry), entry.description))] : []),
    '',
    '## ' + t.pages.insights[0],
    '',
    ...articles.map((entry) => link(entry.title, entryUrl(entry), entry.description)),
    '',
    '## ' + t.footer.company,
    '',
    link(t.pages.about[0], localize(lang, '/about/'), t.pages.about[1]),
    link(t.pages.contact[0], localize(lang, '/contact/'), t.pages.contact[1]),
    '',
    '## Optional',
    '',
    lang === 'en'
      ? link('Bangla version (বাংলা)', '/llms-bn.txt', 'The same map in Bangla.')
      : link('English version', '/llms.txt', 'The same map in English.'),
    link('Full text', '/llms-full.txt', 'Every article and case study in English and Bangla as Markdown.'),
  ].join('\n') + '\n';
}

export function llmsFull() {
  const sections = [...intro.en, ''];
  for (const lang of ['en', 'bn']) {
    for (const entry of [...getEntries('work', lang), ...getEntries('insights', lang)]) {
      sections.push('---', '', '# ' + entry.title, '', 'URL: ' + absolute(entryUrl(entry)), 'Language: ' + lang, 'Updated: ' + entry.updated, '', '> ' + entry.description, '', entry.markdown, '');
    }
  }
  return sections.join('\n');
}

export const textResponse = (body) => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
