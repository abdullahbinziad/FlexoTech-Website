import { guides, guideUrl, industries, industryUrl, services, serviceUrl, siteUrl } from '../../lib/content';

export const dynamic = 'force-static';

export function GET() {
  function link(label, path, description) {
    const url = siteUrl ? new URL(path, siteUrl).href : path;
    return `- [${label}](${url}): ${description}`;
  }

  const content = [
    '# Belful Technologies',
    '',
    '> Belful Technologies is a Bangladesh-focused website, software, and IT solutions company, part of Belful Group.',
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
    link('About Belful Technologies', '/about/', 'Company focus and approach.'),
    link('Discuss your project', '/contact/', 'Prepare a brief for a software project.'),
  ].join('\n');

  return new Response(content + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
