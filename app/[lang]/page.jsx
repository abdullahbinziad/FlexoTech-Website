import { industries, industryUrl, liveServices, serviceUrl, siteUrl } from '@/lib/content';
import { getEntries } from '@/lib/articles';
import { ArticleCards } from '@/app/articles';
import { getDictionary } from '@/lib/dictionary';
import { alternates, digits, localize } from '@/lib/i18n';
import ClientLogos from '@/app/client-logos';
import HeroHeadline from '@/app/hero-headline';
import IndustryIcon from '@/app/industry-icon';
import JsonLd, { organizationData } from '@/app/json-ld';
import { feedTypes } from '@/app/site-page';
import Technologies from '@/app/technologies';
import Testimonials from '@/app/testimonials';
import '@/app/industry-directory.css';
import '@/app/approach.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return siteUrl ? { alternates: { ...alternates(lang, '/'), types: feedTypes(lang) } } : {};
}

export default async function Home({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang);
  const h = t.home;
  const link = (path) => localize(lang, path);

  return <>
    {siteUrl && <JsonLd data={organizationData(lang)} />}
    <HeroHeadline t={t.hero} contactHref={link('/contact/')} />
    <div className="signal"><div className="wrap signal-inner">{h.signal.map((item) => <span key={item}>{item}</span>)}</div></div>
    <ClientLogos t={t.clients} />
    <section className="section panel" id="services">
      <div className="wrap">
        <p className="eyebrow"><i /> {h.servicesEyebrow}</p>
        <h2>{h.servicesTitle[0]}<br /> {h.servicesTitle[1]}</h2>
        <div className="services-layout">
          <div className="accordion service-accordion">
            {liveServices(lang).map((service, index) => <details name="home-services" key={service.id} open={index === 0}>
              <summary><span className="count" aria-hidden="true">{digits(lang, '0' + (index + 1))}</span><strong>{service.title}</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer">
                <p>{service.summary}</p>
                <a className="text-link" href={serviceUrl(lang, service)}>{h.explore} {service.title} <span aria-hidden="true">↗</span></a>
              </div>
            </details>)}
          </div>
          <img className="editorial-image" src="/images/design-to-development.webp" width="960" height="720" alt={h.servicesImageAlt} loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
    <section className="section industry-expertise" id="industry-expertise" aria-labelledby="industry-expertise-title">
      <div className="wrap">
        <div className="industry-expertise-intro">
          <p className="eyebrow"><i /> {h.industriesEyebrow}</p>
          <h2 id="industry-expertise-title">{h.industriesTitle}</h2>
          <p>{h.industriesIntro}</p>
        </div>
        <ul className="industry-expertise-grid">
          {industries(lang).map((industry) => (
            <li key={industry.id}>
              <a href={industryUrl(lang, industry)}>
                <span className="industry-expertise-icon-tile"><IndustryIcon id={industry.id} /></span>
                <h3>{industry.name}</h3>
                <svg className="industry-expertise-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 18 18 6M8 6h10v10" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <div className="industry-expertise-action">
          <a className="button outline" href={link('/industries/')}>{h.allIndustries} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
    <section className="section approach" id="our-approach" aria-labelledby="approach-title">
      <div className="wrap">
        <p className="eyebrow"><i /> {h.approachEyebrow}</p>
        <h2 id="approach-title">{h.approachTitle}</h2>
        <ol className="approach-steps">
          {h.steps.map(([title, copy], index) => (
            <li key={title}>
              <span className="count" aria-hidden="true">{digits(lang, '0' + (index + 1))}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <a className="button outline approach-link" href={link('/work/')}>{h.caseStudies} <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <Technologies t={t.technologies} />
    <section className="section tinted"><div className="wrap two-columns about-band">
      <div>
        <p className="eyebrow"><i /> {h.aboutEyebrow}</p>
        <h2>{h.aboutTitle[0]}<br /> {h.aboutTitle[1]}</h2>
        <p className="intro">{h.aboutIntro}</p>
        <a className="button outline" href={link('/about/')}>{h.aboutLink}</a>
      </div>
      <figure className="editorial-figure">
        <img className="editorial-image" src="/images/bangladesh-collaboration.webp" width="960" height="720" alt={h.dhakaAlt} loading="lazy" decoding="async" />
        <figcaption>{h.dhakaCaption}</figcaption>
      </figure>
    </div></section>
    <Testimonials lang={lang} />
    <section className="section panel"><div className="wrap two-columns">
      <div><p className="eyebrow"><i /> {h.faqEyebrow}</p><h2>{h.faqTitle}</h2></div>
      <div className="accordion">{h.questions.map(([question, answer]) => <details key={question}><summary><strong>{question}</strong><span className="plus" aria-hidden="true" /></summary><div className="answer"><p>{answer}</p></div></details>)}</div>
    </div></section>
    {siteUrl && <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: h.questions.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    }} />}
    <section className="section panel insights"><div className="wrap">
      <p className="eyebrow"><i /> {h.insightsEyebrow}</p><h2>{h.insightsTitle}</h2>
      <ArticleCards lang={lang} entries={getEntries('insights', lang).slice(0, 3)} heading="h3" />
      <a className="text-link" href={link('/insights/')}>{h.allInsights} <span aria-hidden="true">↗</span></a>
    </div></section>
    <section className="section cta"><div className="wrap two-columns"><h2>{h.ctaTitle[0]}<br /> {h.ctaTitle[1]}</h2><a className="button primary" href={link('/contact/')}>{h.ctaButton} <span aria-hidden="true">↗</span></a></div></section>
  </>;
}
