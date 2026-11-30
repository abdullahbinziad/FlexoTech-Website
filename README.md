# Flexo IT Solutions

Website for Flexo IT Solutions, a Belful Technologies company (part of Belful Group).

The first release is a static Next.js site. Services, industry directory entries, hiring roles, and articles are maintained in `lib/content.js`. Each industry page has its own `app/industries/<slug>/page.jsx` file with its layout, copy, and SEO metadata.

## Local development

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To rebrand the site, edit the palette in `lib/theme.js`. All pages, the logo,
the favicon, and the browser theme color use this palette. For cPanel, rebuild
and upload the updated static export.

## Build for cPanel

1. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin and `NEXT_PUBLIC_CONTACT_EMAIL` to the official inbox.
2. Run `npm ci` and `npm run build` locally or in CI.
3. Upload the **contents** of `out/` to the domain's cPanel document root, keeping the directory structure intact. Where Apache permits it, set `ErrorDocument 404 /404.html` in the document root's `.htaccess`.
4. Check the homepage, a nested industry URL, `/robots.txt`, `/sitemap.xml`, and `/llms.txt` on the final domain. Verify the domain and submit the sitemap in [Google Search Console](https://search.google.com/search-console/) and [Bing Webmaster Tools](https://www.bing.com/webmasters/). If using HTML meta verification, set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` to the respective tag values before building.
5. Check that the public host and CDN allow [OAI-SearchBot](https://developers.openai.com/api/docs/bots) to reach the site. The static `robots.txt` allows it and points to the sitemap. The optional `llms.txt` provides a plain-text directory of site content.

A build without the site URL carries `noindex` metadata for preview. Without an email address, the contact page downloads a project brief. With an email address, it opens an editable email draft for the visitor to send.

The floating project contact button uses the configured WhatsApp number. Set
`NEXT_PUBLIC_CALENDLY_URL` to the HTTPS booking link and `NEXT_PUBLIC_CEO_PHOTO`
to a path such as `/ceo.webp` after adding the photo to `public/`. Rebuild
the static site after changing these settings.

Publish approved service copy and genuine portfolio items. When a CMS and enquiry storage are needed, confirm the host's Node.js Application Manager and MySQL support, then add server-side persistence while keeping public pages pre-rendered where possible.
