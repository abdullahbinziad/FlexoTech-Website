import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { Marked, Renderer } from 'marked';
import { localize } from './i18n';

// Articles and case studies are Markdown files in the repository:
//   content/<collection>/<slug>/en.md and bn.md
// Both languages are required so every page has a matching hreflang pair.
// See CONTENT.md for the frontmatter fields.

export const collections = {
  insights: { dir: 'insights', path: '/insights/' },
  work: { dir: 'work', path: '/work/' },
};

export const categories = {
  'website-development': {
    en: ['Website Development', 'Planning, building, and improving business websites and online stores.'],
    bn: ['ওয়েবসাইট ডেভেলপমেন্ট', 'বিজনেস ওয়েবসাইট আর অনলাইন স্টোরের পরিকল্পনা, তৈরি আর উন্নয়ন।'],
  },
  'software-development': {
    en: ['Custom Software', 'Scoping and delivering custom software, ERP, and business applications.'],
    bn: ['কাস্টম সফটওয়্যার', 'কাস্টম সফটওয়্যার, ERP আর বিজনেস অ্যাপ্লিকেশনের স্কোপ ঠিক করা ও ডেলিভারি।'],
  },
  'mobile-apps': {
    en: ['Mobile Apps', 'Android and iOS app planning, development, and maintenance.'],
    bn: ['মোবাইল অ্যাপ', 'Android ও iOS অ্যাপের পরিকল্পনা, ডেভেলপমেন্ট আর রক্ষণাবেক্ষণ।'],
  },
  'ui-ux-design': {
    en: ['UI/UX Design', 'Designing interfaces and workflows people can use without help.'],
    bn: ['UI/UX ডিজাইন', 'এমন ইন্টারফেস আর ওয়ার্কফ্লো ডিজাইন, যা মানুষ সহজেই ব্যবহার করতে পারে।'],
  },
  'ai-automation': {
    en: ['AI & Automation', 'Practical AI and workflow automation for businesses.'],
    bn: ['AI ও অটোমেশন', 'ব্যবসার জন্য ব্যবহারিক AI আর ওয়ার্কফ্লো অটোমেশন।'],
  },
  ecommerce: {
    en: ['E-commerce', 'Online selling, payments, delivery, and inventory in Bangladesh and beyond.'],
    bn: ['ই-কমার্স', 'বাংলাদেশ ও দেশের বাইরে অনলাইন বিক্রি, পেমেন্ট, ডেলিভারি আর ইনভেন্টরি।'],
  },
  'seo-marketing': {
    en: ['SEO & Digital Marketing', 'Getting found on Google and AI search, and turning visitors into enquiries.'],
    bn: ['SEO ও ডিজিটাল মার্কেটিং', 'Google আর AI সার্চে খুঁজে পাওয়া, আর ভিজিটরকে গ্রাহকে রূপান্তর।'],
  },
  'it-infrastructure': {
    en: ['IT Infrastructure', 'Hosting, servers, data centers, and IT equipment for growing businesses.'],
    bn: ['আইটি ইনফ্রাস্ট্রাকচার', 'বাড়তে থাকা ব্যবসার জন্য হোস্টিং, সার্ভার, ডেটা সেন্টার আর আইটি যন্ত্রপাতি।'],
  },
  'business-guides': {
    en: ['Business Guides', 'Budgets, hiring, and decisions behind a digital project.'],
    bn: ['বিজনেস গাইড', 'ডিজিটাল প্রজেক্টের বাজেট, হায়ারিং আর সিদ্ধান্ত নেওয়ার গাইড।'],
  },
};

export const PAGE_SIZE = 24;

const marked = new Marked({ gfm: true });
// Open outside links in the same tab but mark them for search engines.
marked.use({
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const titleAttr = title ? ` title="${title}"` : '';
      return `<a href="${href}"${titleAttr}${external ? ' rel="noopener"' : ''}>${text}</a>`;
    },
    table(token) {
      return '<div class="table-scroll">' + Renderer.prototype.table.call(this, token) + '</div>';
    },
  },
});

const required = ['title', 'description', 'date', 'category'];
const cache = {};

function readEntry(collection, slug, lang) {
  const file = path.join(process.cwd(), 'content', collections[collection].dir, slug, lang + '.md');
  if (!fs.existsSync(file)) throw new Error(`Missing ${lang}.md for content/${collections[collection].dir}/${slug}. Every entry needs en.md and bn.md.`);
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  for (const field of required) {
    if (!data[field]) throw new Error(`content/${collections[collection].dir}/${slug}/${lang}.md is missing "${field}" in its frontmatter.`);
  }
  if (!categories[data.category]) throw new Error(`content/${collections[collection].dir}/${slug}/${lang}.md uses unknown category "${data.category}". Add it to lib/articles.js.`);
  const toDate = (value) => (value instanceof Date ? value : new Date(value)).toISOString().slice(0, 10);
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    collection,
    lang,
    title: data.title,
    description: data.description,
    date: toDate(data.date),
    updated: data.updated ? toDate(data.updated) : toDate(data.date),
    category: data.category,
    services: data.services ?? [],
    industries: data.industries ?? [],
    client: data.client,
    draft: Boolean(data.draft),
    minutes: Math.max(1, Math.round(words / 200)),
    markdown: content.trim(),
  };
}

function load(collection) {
  if (cache[collection]) return cache[collection];
  const dir = path.join(process.cwd(), 'content', collections[collection].dir);
  const slugs = fs.existsSync(dir) ? fs.readdirSync(dir).filter((name) => fs.statSync(path.join(dir, name)).isDirectory()) : [];
  const entries = slugs.map((slug) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`content/${collections[collection].dir}/${slug}: folder names must be lowercase English words joined by hyphens.`);
    return { slug, en: readEntry(collection, slug, 'en'), bn: readEntry(collection, slug, 'bn') };
  }).filter((entry) => !entry.en.draft && !entry.bn.draft);
  entries.sort((a, b) => b.en.date.localeCompare(a.en.date) || a.slug.localeCompare(b.slug));
  cache[collection] = entries;
  return entries;
}

export const getEntries = (collection, lang) => load(collection).map((entry) => entry[lang]);
export const getEntry = (collection, lang, slug) => load(collection).find((entry) => entry.slug === slug)?.[lang];
export const entrySlugs = (collection) => load(collection).map(({ slug }) => slug);
export const entryPath = (entry) => collections[entry.collection].path + entry.slug + '/';
export const entryUrl = (entry) => localize(entry.lang, entryPath(entry));
export const renderMarkdown = (markdown) => marked.parse(markdown);

export const categoryPath = (category) => '/insights/category/' + category + '/';
export const categoryName = (lang, category) => categories[category][lang][0];
export const usedCategories = () => Object.keys(categories).filter((category) => load('insights').some((entry) => entry.en.category === category));

export function pageCount(total) {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

// Articles that share a category, service, or industry, newest first.
export function relatedEntries(entry, limit = 3) {
  const score = (other) => (other.category === entry.category ? 2 : 0)
    + other.services.filter((id) => entry.services.includes(id)).length * 2
    + other.industries.filter((id) => entry.industries.includes(id)).length;
  return getEntries('insights', entry.lang)
    .filter((other) => other.slug !== entry.slug)
    .map((other) => [score(other), other])
    .filter(([points]) => points > 0)
    .sort((a, b) => b[0] - a[0] || b[1].date.localeCompare(a[1].date))
    .slice(0, limit)
    .map(([, other]) => other);
}

export const entriesFor = (lang, key, id, limit = 3) => getEntries('insights', lang).filter((entry) => entry[key].includes(id)).slice(0, limit);

export function formatDate(lang, date) {
  return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
}
