import { notFound } from 'next/navigation';
import { guides, guideUrl, industries, industryUrl, roles, services, siteUrl, slug } from '../lib/content';
import Brief from './brief';
import ServiceGrid from './service-grid';

const pages = {
  services: ['Our Services', 'Explore product design, web and mobile development, AI, and software delivery.'],
  industries: ['Industries', 'Explore the kinds of workflows software can support across different sectors.'],
  hire: ['Hire Developers', 'Identify the engineering roles your project needs. Availability is confirmed during scoping.'],
  work: ['Case Studies', 'A space for Flexo IT Solutions projects that can be shared with client approval.'],
  about: ['About Flexo IT Solutions', 'A Bangladesh-focused IT company for businesses here and teams around the world.'],
  insights: ['Insights', 'Practical guides for planning and delivering a digital project.'],
  contact: ['Discuss Your Project', 'Put your goals, requirements, and timeline into a short project brief.'],
};

const servicePages = Object.fromEntries(services.map((service) => [slug(service.title), service]));
const guidePages = Object.fromEntries(guides.map((guide) => [slug(guide.title), guide]));
const detailPages = { services: servicePages, insights: guidePages };

function pagePath(section, id) {
  return id === undefined ? '/' + section + '/' : '/' + section + '/' + id + '/';
}

export function detailParams(section) {
  return Object.keys(detailPages[section]).map((id) => ({ id }));
}

function getPage(section, id) {
  if (id === undefined) {
    const [title, summary] = pages[section];
    return { section, title, summary };
  }
  if (Object.hasOwn(detailPages[section], id)) {
    return { section, detail: true, ...detailPages[section][id] };
  }
  notFound();
}

export function pageMetadata(section, id) {
  const { title, summary } = getPage(section, id);
  return pageSeo(title, summary, pagePath(section, id));
}

export function pageSeo(title, summary, url) {
  return {
    title,
    description: summary,
    openGraph: { title, description: summary, siteName: 'Flexo IT Solutions', ...(siteUrl ? { url } : {}) },
    ...(siteUrl ? { alternates: { canonical: url } } : {}),
  };
}

function StartProject() {
  return <a className="button primary" href="/contact/">Prepare a project brief <span aria-hidden="true">↗</span></a>;
}

function BreadcrumbData({ section, id, title }) {
  const crumbs = [
    ['Home', '/'],
    [pages[section][0], pagePath(section)],
    [title, pagePath(section, id)],
  ];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(path, siteUrl).href,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

function Directory({ page }) {
  switch (page.section) {
    case 'services':
      return <ServiceGrid heading="h2" />;
    case 'industries':
      return <div className="cards">{industries.map(([name, example]) => <article className="card" id={slug(name)} key={name}>
        <h2><a href={industryUrl(name)}>{name} <span aria-hidden="true">↗</span></a></h2>
        <p>{example}.</p>
      </article>)}</div>;
    case 'hire':
      return <><div className="cards">{Object.entries(roles).map(([name, jobs]) => <article className="card" id={slug(name)} key={name}>
        <h2>{name}</h2><ul>{jobs.map((job) => <li key={job}>{job}</li>)}</ul>
      </article>)}</div><StartProject /></>;
    case 'insights':
      return <div className="cards guide-cards">{guides.map((guide) => <article className="card" key={guide.title}>
        <h2><a href={guideUrl(guide)}>{guide.title} <span aria-hidden="true">↗</span></a></h2><p>{guide.summary}</p>
      </article>)}</div>;
    case 'contact':
      return <div className="detail-layout contact-detail">
        <div className="reading">
          <p className="eyebrow"><i /> Your project</p>
          <h2>Start with the problem you want to solve.</h2>
          <p>Describe who will use the product, what they need to do, and any deadlines or systems we should account for.</p>
        </div>
        <Brief />
        <img className="editorial-image contact-planning-image" src="/images/project-planning.webp" width="960" height="720" alt="" loading="lazy" decoding="async" />
      </div>;
    case 'work':
      return <div className="reading"><h2>Project stories</h2><p>We’ll share approved case studies here as they become available. For now, explore the work Flexo IT Solutions is set up to discuss.</p><a className="button primary" href="/services/">Explore Our Services ↗</a></div>;
    case 'about':
      return <div className="detail-layout">
        <div className="reading">
          <h2>Built around your business</h2>
          <p>Flexo IT Solutions is the IT solutions arm of Belful Technologies, part of Belful Group. We are building an IT practice for organizations that want a well-scoped product and a clear delivery process. We start with who will use the software, how they work today, and what should improve.</p>
          <h2>Local context, international collaboration</h2>
          <p>Our primary focus is Bangladesh. For projects across borders, we scope language, time zones, reviews, and handover early so everyone knows how the work will move forward.</p>
          <StartProject />
        </div>
        <figure className="editorial-figure">
          <img className="editorial-image" src="/images/bangladesh-collaboration.webp" width="960" height="720" alt="Illustrative scene of software professionals reviewing a prototype in Dhaka" loading="lazy" decoding="async" />
          <figcaption>AI-generated illustration of a software workspace in Dhaka.</figcaption>
        </figure>
      </div>;
  }
}

export function PageHero({ section, id, title, summary, children }) {
  return <>
    {siteUrl && id && <BreadcrumbData section={section} id={id} title={title} />}
    <section className="page-hero tinted"><div className="wrap page-hero-grid">
      <div>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          {id && <><a href={pagePath(section)}>{pages[section][0]}</a><span aria-hidden="true">/</span></>}
          <span aria-current="page">{title}</span>
        </nav>
        <h1>{title}</h1><p>{summary}</p>
        {children}
      </div>
      <div className="page-mark" aria-hidden="true">↗</div>
    </div></section>
  </>;
}

export default function SitePage({ section, id }) {
  const page = getPage(section, id);
  return <>
    <PageHero section={section} id={id} title={page.title} summary={page.summary} />
    <section className="section panel"><div className="wrap">
      {page.detail && page.section === 'services' && <div className="detail-layout">
        <div className="reading"><p className="eyebrow"><i /> Capabilities</p><h2>What we can scope</h2>
          <ul className="scope-list">{page.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <aside className="card detail-cta"><h2>Have a project in mind?</h2><p>Tell us what you need and where you want to start.</p><StartProject /></aside>
      </div>}
      {page.detail && page.section === 'insights' && <article className="reading article-body">
        {page.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
        <StartProject />
      </article>}
      {!page.detail && <Directory page={page} />}
    </div></section>
  </>;
}
