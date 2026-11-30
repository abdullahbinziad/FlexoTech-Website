import { guides, guideUrl, industries, industryUrl, services, serviceUrl, siteUrl } from '@/lib/content';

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
    ...services('en').map((service) => link(service.title, serviceUrl('en', service), service.summary)),
    '',
    '## Industry software',
    '',
    ...industries('en').map((industry) => link(industry.name, industryUrl('en', industry), industry.summary + '.')),
    '',
    '## Guides',
    '',
    ...guides('en').map((guide) => link(guide.title, guideUrl('en', guide), guide.summary)),
    '',
    '## Company',
    '',
    link('About Belful Technologies', '/about/', 'Company focus and approach.'),
    link('Discuss your project', '/contact/', 'Prepare a brief for a software project.'),
    '',
    '## Bangla',
    '',
    link('বেলফুল টেকনোলজিস (Bangla homepage)', '/bn/', 'Every page is also available in Bangla under /bn/.'),
  ].join('\n');

  return new Response(content + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
