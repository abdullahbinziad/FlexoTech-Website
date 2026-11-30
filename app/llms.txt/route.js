import { guides, guideUrl, industries, industryUrl, services, serviceUrl, siteUrl } from '../../lib/content';

export const dynamic = 'force-static';

export function GET() {
  function link(label, path, description) {
    const url = siteUrl ? new URL(path, siteUrl).href : path;
    return `- [${label}](${url}): ${description}`;
  }

  const content = [
    '# Flexo IT Solutions',
    '',
    '> Flexo IT Solutions is a Bangladesh-focused IT solutions and software development company, a Belful Technologies company (part of Belful Group).',
    '',
    '## Services',
    '',
    ...services.map((service) => link(service.title, serviceUrl(service), service.summary)),
    '',
    '## Industry software',
    '',
    ...industries.map(([name, summary]) => link(name, industryUrl(name), summary + '.')),
    '',
    '## Guides',
    '',
    ...guides.map((guide) => link(guide.title, guideUrl(guide), guide.summary)),
    '',
    '## Company',
    '',
    link('About Flexo IT Solutions', '/about/', 'Company focus and approach.'),
    link('Discuss your project', '/contact/', 'Prepare a brief for a software project.'),
  ].join('\n');

  return new Response(content + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
