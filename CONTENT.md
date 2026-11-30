# Writing articles and case studies

Every article and case study is a folder of Markdown files in this repository. There is no CMS or database: add the files, merge the pull request, and Vercel rebuilds the site.

```
content/
  insights/<slug>/en.md   → /insights/<slug>/
  insights/<slug>/bn.md   → /bn/insights/<slug>/
  work/<slug>/en.md       → /work/<slug>/      (case studies)
  work/<slug>/bn.md       → /bn/work/<slug>/
```

- `<slug>` is lowercase English words joined by hyphens, and becomes the URL in both languages. Don't rename a published slug; add a redirect if one must change.
- Both `en.md` and `bn.md` are required. The build fails if one is missing, so every page has its hreflang pair.

## Frontmatter

```yaml
---
title: "How much does a business website cost in Bangladesh?"   # page <h1> and <title>, ideally under 60 characters
description: "Typical price ranges, what drives them, and how to plan a budget."  # meta description, 120–160 characters
date: 2026-12-01            # first published (YYYY-MM-DD)
updated: 2026-12-15         # optional; last real content change
category: website-development
services: [website-development]        # optional; links the article or case study from these service pages
industries: [retail-fmcg]              # optional; used for related articles
client: "Client name"                  # case studies only, optional
draft: true                            # optional; hides the entry in both languages
---
```

Categories are defined in `lib/articles.js`: `website-development`, `software-development`, `mobile-apps`, `ui-ux-design`, `ai-automation`, `ecommerce`, `seo-marketing`, `it-infrastructure`, `business-guides`. Service ids are in `lib/services.js` (`website-development`, `ecommerce-development`, `custom-software-development`, `mobile-app-development`, `erp-pos-software`, `it-support-maintenance`, `ai-development-services`, and the coming-soon `data-center-services`, `servers-it-equipment`, `networking-isp-setup`, `cctv-security-systems`). Industry ids are the industry page slugs.

## Body

Standard Markdown with GitHub tables. Start with a short answer paragraph, then `##` sections (don't add another `#` heading; the title is the `<h1>`). Link to related services and articles with site paths (`/services/website-development/`, or `/bn/...` in Bangla files).

## What the site does automatically

- Lists the entry on `/insights/` (24 per page, newest first), its category page, the homepage (newest three), and the service pages it names.
- Adds it to `sitemap.xml` with `lastmod`, `/feed.xml` or `/feed-bn.xml`, `/llms.txt`, `/llms-bn.txt`, and the full text to `/llms-full.txt`.
- Adds BlogPosting and BreadcrumbList structured data, canonical and hreflang links, Open Graph and Twitter tags, and related articles.

## Writing for Google and AI answers

- One clear search question per article. Answer it in the first two sentences, in plain language.
- Use concrete Bangladesh context: BDT prices, bKash/Nagad/SSLCommerz, local delivery, Bangla content. AI assistants quote specific, factual passages.
- Write the Bangla version as natural Bangla for the same reader, not a word-for-word translation. Bangla searchers often mix English terms (ওয়েবসাইট, সফটওয়্যার); use the words they type.
- Keep facts current; change `updated` only when the content really changes.
