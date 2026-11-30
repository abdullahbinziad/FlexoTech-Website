import { categoryName, categoryPath, entryUrl, formatDate, relatedEntries, renderMarkdown, usedCategories } from '@/lib/articles';
import { services, serviceUrl, siteUrl } from '@/lib/content';
import { getDictionary } from '@/lib/dictionary';
import { digits, localize } from '@/lib/i18n';
import JsonLd from './json-ld';
import { PageHero } from './site-page';
import './articles.css';

function Meta({ lang, entry, compact }) {
  const t = getDictionary(lang).blog;
  return <p className="article-meta">
    <a href={localize(lang, categoryPath(entry.category))}>{categoryName(lang, entry.category)}</a>
    <span aria-hidden="true">·</span>
    <time dateTime={entry.date}>{formatDate(lang, entry.date)}</time>
    {!compact && <><span aria-hidden="true">·</span><span>{t.minRead(entry.minutes)}</span></>}
  </p>;
}

export function ArticleCards({ lang, entries, heading: Heading = 'h2' }) {
  return <div className="cards article-cards">{entries.map((entry) => <article className="card article-card" key={entry.slug}>
    {entry.collection === 'insights' && <Meta lang={lang} entry={entry} compact />}
    <Heading><a href={entryUrl(entry)}>{entry.title} <span aria-hidden="true">↗</span></a></Heading>
    <p>{entry.description}</p>
  </article>)}</div>;
}

export function CategoryNav({ lang, active }) {
  const t = getDictionary(lang).blog;
  return <nav className="category-nav" aria-label={t.topics}>
    <a href={localize(lang, '/insights/')} aria-current={active ? undefined : 'page'}>{t.allCategories}</a>
    {usedCategories().map((category) => <a key={category} href={localize(lang, categoryPath(category))}
      aria-current={category === active ? 'page' : undefined}>{categoryName(lang, category)}</a>)}
  </nav>;
}

export function Pagination({ lang, page, pages, base }) {
  if (pages < 2) return null;
  const t = getDictionary(lang).blog;
  const href = (n) => localize(lang, n === 1 ? base : base + 'page/' + n + '/');
  return <nav className="pagination" aria-label={t.page(digits(lang, page))}>
    {page > 1 && <a className="button outline" href={href(page - 1)} rel="prev">← {t.previous}</a>}
    <span>{t.page(digits(lang, page))} / {digits(lang, pages)}</span>
    {page < pages && <a className="button outline" href={href(page + 1)} rel="next">{t.next} →</a>}
  </nav>;
}

// One article or case study page, with BlogPosting schema and internal links.
export function ArticleView({ lang, entry, section }) {
  const t = getDictionary(lang);
  const related = entry.collection === 'insights' ? relatedEntries(entry) : [];
  const linkedServices = services(lang).filter((service) => entry.services.includes(service.id));
  const url = siteUrl && new URL(entryUrl(entry), siteUrl).href;

  return <>
    {siteUrl && <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': entry.collection === 'work' ? 'Article' : 'BlogPosting',
      headline: entry.title,
      description: entry.description,
      inLanguage: lang === 'bn' ? 'bn-BD' : 'en',
      datePublished: entry.date,
      dateModified: entry.updated,
      url,
      mainEntityOfPage: url,
      image: new URL(lang === 'bn' ? '/og-bn.jpg' : '/og.jpg', siteUrl).href,
      articleSection: categoryName(lang, entry.category),
      wordCount: entry.markdown.split(/\s+/).length,
      author: { '@type': 'Organization', name: 'Belful Technologies', url: new URL('/', siteUrl).href },
      publisher: { '@id': new URL('/', siteUrl).href + '#organization' },
    }} />}
    <PageHero lang={lang} section={section} id={entry.slug} title={entry.title} summary={entry.description}>
      {entry.collection === 'insights' ? <Meta lang={lang} entry={entry} /> : entry.client && <p className="article-meta"><span>{t.blog.client}: {entry.client}</span></p>}
    </PageHero>
    <section className="section panel"><div className="wrap">
      <article className="reading article-body prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(entry.markdown) }} />
      <div className="reading article-footer">
        <p className="article-meta">
          <span>{t.blog.by}</span><span aria-hidden="true">·</span>
          <span>{t.blog.updated}: <time dateTime={entry.updated}>{formatDate(lang, entry.updated)}</time></span>
        </p>
        {linkedServices.length > 0 && <div className="related-block">
          <h2>{t.blog.relatedServices}</h2>
          <ul className="scope-list">{linkedServices.map((service) => <li key={service.id}><a className="text-link" href={serviceUrl(lang, service)}>{service.title}</a></li>)}</ul>
        </div>}
        <aside className="card detail-cta">
          <h2>{t.page.ctaTitle}</h2><p>{t.page.ctaCopy}</p>
          <a className="button primary" href={localize(lang, '/contact/')}>{t.page.startProject} <span aria-hidden="true">↗</span></a>
        </aside>
      </div>
      {related.length > 0 && <div className="related-block related-articles">
        <h2>{t.blog.related}</h2>
        <ArticleCards lang={lang} entries={related} heading="h3" />
      </div>}
    </div></section>
  </>;
}
