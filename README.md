# Belful Technologies

Website for Belful Technologies, a Belful Group company.

The site is a Next.js app in English and Bangla, hosted on Vercel.

- English pages are at the root (`/services/`), Bangla pages under `/bn` (`/bn/services/`). Both are built from `app/[lang]/`.
- Services, industries, hiring roles, and articles are in `lib/content.js`, with an `en` and `bn` version of each entry. Menu, footer, homepage, and other interface text is in `lib/dictionary.js`.
- Articles and case studies are Markdown files in `content/insights/` and `content/work/`, one folder per entry with `en.md` and `bn.md`. See [CONTENT.md](CONTENT.md).
- Each industry page has `app/[lang]/industries/<slug>/en.jsx` and `bn.jsx` with its layout, copy, and SEO title. Change both files when the page changes.
- `proxy.js` sends first-time visitors from Bangladesh (Vercel's `x-vercel-ip-country` header) to the Bangla page. The header language switch saves the visitor's choice in a `lang` cookie, which takes priority. Search engine bots are never redirected.
- Every page has a canonical URL and `hreflang` links (`en`, `bn`, `x-default`), and `sitemap.xml` lists both languages. `robots.txt` allows search engines and AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and others). `/llms.txt`, `/llms-bn.txt` and `/llms-full.txt` describe the site for AI assistants, and `/feed.xml` and `/feed-bn.xml` are RSS feeds.

## Local development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The theme system lives in `lib/theme.js`. It holds three ready themes
(`jasmine`, `teal`, `graphite`) plus shared fonts and corner radii; every value
becomes a CSS variable (`var(--accent)`, `var(--radius-md)`, ...). Switch the
whole site by changing `activeTheme` there, or by setting `SITE_THEME` on Vercel.
All pages, the jasmine logo (`lib/logo.js`), the favicon, and the browser theme
color follow the active theme. New CSS should use these variables, never raw
colors or radii.

## Deploy on Vercel

1. In [Vercel](https://vercel.com/new), import this GitHub repository. The Next.js settings are detected automatically.
2. Under **Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin (for example `https://belful.com`) and `NEXT_PUBLIC_CONTACT_EMAIL` to the official inbox. Optional: `NEXT_PUBLIC_CONTACT_WHATSAPP`, `NEXT_PUBLIC_CALENDLY_URL`, `NEXT_PUBLIC_CEO_PHOTO`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`.
3. Under **Settings → Domains**, add the domain and update its DNS records as Vercel shows.
4. Check the homepage, `/bn/`, a nested industry URL, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/feed.xml` on the final domain. Verify the domain and submit the sitemap in [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/).
5. Don't skip Bing: ChatGPT search and Microsoft Copilot draw on Bing's index.

A build without the site URL carries `noindex` metadata for preview. Without an email address, the contact page downloads a project brief. With an email address, it opens an editable email draft for the visitor to send.

The floating project contact button uses the configured WhatsApp number. Set
`NEXT_PUBLIC_CALENDLY_URL` to the HTTPS booking link and `NEXT_PUBLIC_CEO_PHOTO`
to a path such as `/ceo.webp` after adding the photo to `public/`. Redeploy
after changing these settings.

Publish approved service copy and genuine portfolio items. When a CMS and enquiry storage are needed, add server-side persistence while keeping public pages pre-rendered.
