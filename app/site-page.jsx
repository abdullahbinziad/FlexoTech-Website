import { notFound } from 'next/navigation';
import { industries, industryUrl, roles, services, siteUrl } from '@/lib/content';
import { getDictionary } from '@/lib/dictionary';
import { alternates, localize, ogLocale } from '@/lib/i18n';
import { ContactButtons, ContactList, OfficeMap } from './contact-details';
import JsonLd from './json-ld';
import ServiceGrid from './service-grid';
import Quote from './quote';

const detailPages = {
  services: (lang) => services(lang),
};

function pagePath(section, id) {
  return id === undefined ? '/' + section + '/' : '/' + section + '/' + id + '/';
}

export function detailParams(section) {
  return detailPages[section]('en').map(({ id }) => ({ id }));
}

function getPage(lang, section, id) {
  if (id === undefined) {
    const [title, summary] = getDictionary(lang).pages[section];
    return { section, title, summary };
  }
  const page = detailPages[section](lang).find((entry) => entry.id === id);
  if (page) return { section, detail: true, ...page };
  notFound();
}

export function pageMetadata(lang, section, id) {
  const { title, summary } = getPage(lang, section, id);
  return pageSeo(lang, title, summary, pagePath(section, id));
}

// Title, description, canonical URL and hreflang links for one page.
// `path` is the English path; the Bangla URL is derived from it.
export function pageSeo(lang, title, summary, path, { type = 'website', ...openGraph } = {}) {
  const url = localize(lang, path);
  return {
    title,
    description: summary,
    openGraph: {
      title, description: summary, siteName: 'Belful Technologies', locale: ogLocale[lang], type, images: [ogImage(lang)],
      ...openGraph, ...(siteUrl ? { url } : {}),
    },
    twitter: { card: 'summary_large_image', title, description: summary, images: [ogImage(lang).url] },
    ...(siteUrl ? { alternates: { ...alternates(lang, path), types: feedTypes(lang) } } : {}),
  };
}

export const ogImage = (lang) => ({ url: lang === 'bn' ? '/og-bn.jpg' : '/og.jpg', width: 1200, height: 630, alt: 'Belful Technologies' });
export const feedTypes = (lang) => ({ 'application/rss+xml': lang === 'bn' ? '/feed-bn.xml' : '/feed.xml' });

function StartProject({ lang }) {
  return <a className="button primary" href={localize(lang, '/contact/')}>{getDictionary(lang).page.startProject} <span aria-hidden="true">↗</span></a>;
}

function BreadcrumbData({ lang, section, id, title }) {
  const t = getDictionary(lang);
  const crumbs = [
    [t.page.home, '/'],
    [t.pages[section][0], pagePath(section)],
    [title, pagePath(section, id)],
  ];
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(localize(lang, path), siteUrl).href,
    })),
  }} />;
}

function Directory({ lang, page }) {
  const t = getDictionary(lang).page;
  const link = (path) => localize(lang, path);
  switch (page.section) {
    case 'services':
      return <ServiceGrid lang={lang} heading="h2" />;
    case 'industries':
      return <div className="cards">{industries(lang).map((industry) => <article className="card" id={industry.id} key={industry.id}>
        <h2><a href={industryUrl(lang, industry)}>{industry.name} <span aria-hidden="true">↗</span></a></h2>
        <p>{industry.summary}{lang === 'bn' ? '।' : '.'}</p>
      </article>)}</div>;
    case 'hire':
      return <><div className="cards">{roles(lang).map(({ id, title, jobs }) => <article className="card" id={id} key={id}>
        <h2>{title}</h2><ul>{jobs.map((job) => <li key={job}>{job}</li>)}</ul>
      </article>)}</div><StartProject lang={lang} /></>;
    case 'contact': {
      const c = getDictionary(lang).contactInfo;
      return <div className="contact-page">
        <div className="contact-info">
          <h2>{c.title}</h2>
          <ContactList lang={lang} />
          <ContactButtons lang={lang} />
          <OfficeMap lang={lang} />
        </div>
        <Quote lang={lang} />
      </div>;
    }
    case 'work':
      return <div className="reading"><h2>{t.workTitle}</h2><p>{t.workCopy}</p><a className="button primary" href={link('/services/')}>{t.workButton} ↗</a></div>;
  }
}

export function PageHero({ lang, section, id, title, summary, children }) {
  const t = getDictionary(lang);
  return <>
    {siteUrl && id && <BreadcrumbData lang={lang} section={section} id={id} title={title} />}
    <section className="page-hero tinted"><div className="wrap page-hero-grid">
      <div>
        <nav className="breadcrumb" aria-label={t.page.breadcrumb}>
          <a href={localize(lang, '/')}>{t.page.home}</a><span aria-hidden="true">/</span>
          {id && <><a href={localize(lang, pagePath(section))}>{t.pages[section][0]}</a><span aria-hidden="true">/</span></>}
          <span aria-current="page">{title}</span>
        </nav>
        <h1>{title}</h1><p>{summary}</p>
        {children}
      </div>
      <div className="page-mark" aria-hidden="true">↗</div>
    </div></section>
  </>;
}

export default function SitePage({ lang, section, id }) {
  const page = getPage(lang, section, id);
  return <>
    <PageHero lang={lang} section={section} id={id} title={page.title} summary={page.summary} />
    <section className="section panel"><div className="wrap">
      {!page.detail && <Directory lang={lang} page={page} />}
    </div></section>
  </>;
}
