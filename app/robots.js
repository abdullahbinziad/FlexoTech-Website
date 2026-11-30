import { siteUrl } from '@/lib/content';

export const dynamic = 'force-static';

// Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini,
// Copilot) may read every public page, so the site can be cited in answers.
const aiCrawlers = [
  'Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User',
  'Applebot', 'Applebot-Extended', 'DuckAssistBot', 'meta-externalagent', 'CCBot',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: '/' })),
    ],
    ...(siteUrl ? { sitemap: new URL('/sitemap.xml', siteUrl).href } : {}),
  };
}
