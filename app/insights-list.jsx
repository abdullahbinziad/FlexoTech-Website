import { notFound } from 'next/navigation';
import { categories, categoryName, categoryPath, getEntries, PAGE_SIZE, pageCount } from '@/lib/articles';
import { getDictionary } from '@/lib/dictionary';
import { digits } from '@/lib/i18n';
import { ArticleCards, CategoryNav, Pagination } from './articles';
import { PageHero, pageSeo } from './site-page';

function listData(lang, category) {
  const all = getEntries('insights', lang);
  return category ? all.filter((entry) => entry.category === category) : all;
}

// Page 1 lives at the base path, later pages at base + 'page/N/'.
export function listParams(category) {
  const pages = pageCount(listData('en', category).length);
  return Array.from({ length: pages - 1 }, (_, index) => ({ page: String(index + 2) }));
}

function listInfo(lang, category, page) {
  const t = getDictionary(lang);
  const [title, summary] = category ? categories[category][lang] : t.pages.insights;
  const base = category ? categoryPath(category) : '/insights/';
  const path = page > 1 ? base + 'page/' + page + '/' : base;
  const fullTitle = page > 1 ? title + ' · ' + t.blog.page(digits(lang, page)) : title;
  return { title, fullTitle, summary, base, path };
}

export function listMetadata(lang, category, page = 1) {
  if (category && !categories[category]) notFound();
  const { fullTitle, summary, path } = listInfo(lang, category, page);
  return pageSeo(lang, fullTitle, summary, path);
}

export default function InsightsList({ lang, category, page = 1 }) {
  if (category && !categories[category]) notFound();
  const entries = listData(lang, category);
  const pages = pageCount(entries.length);
  if (!Number.isInteger(page) || page < 1 || page > pages) notFound();
  const { title, summary, base } = listInfo(lang, category, page);
  const t = getDictionary(lang).blog;
  const shown = entries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return <>
    <PageHero lang={lang} section="insights" id={category ? 'category/' + category : undefined} title={category ? categoryName(lang, category) : title} summary={summary} />
    <section className="section panel"><div className="wrap">
      <CategoryNav lang={lang} active={category} />
      {shown.length ? <ArticleCards lang={lang} entries={shown} /> : <p>{t.empty}</p>}
      <Pagination lang={lang} page={page} pages={pages} base={base} />
    </div></section>
  </>;
}
