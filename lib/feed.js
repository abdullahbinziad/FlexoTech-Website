import { entryUrl, getEntries } from './articles';
import { siteUrl } from './content';
import { getDictionary } from './dictionary';
import { localize } from './i18n';

const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// RSS 2.0 feed of the newest 50 articles in one language.
export function feed(lang, path) {
  const base = siteUrl || 'http://localhost:3000';
  const t = getDictionary(lang);
  const items = getEntries('insights', lang).slice(0, 50).map((entry) => {
    const url = new URL(entryUrl(entry), base).href;
    return `<item><title>${escape(entry.title)}</title><link>${url}</link><guid>${url}</guid><description>${escape(entry.description)}</description><pubDate>${new Date(entry.date).toUTCString()}</pubDate></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${escape(t.blog.from)}</title>
<link>${new URL(localize(lang, '/insights/'), base).href}</link>
<description>${escape(t.pages.insights[1])}</description>
<language>${lang === 'bn' ? 'bn-BD' : 'en'}</language>
<atom:link href="${new URL(path, base).href}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel></rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
