import { getEntries } from '@/lib/articles';
import { liveServices, services, serviceUrl, siteUrl } from '@/lib/content';
import { getDictionary } from '@/lib/dictionary';
import { digits } from '@/lib/i18n';
import { ArticleCards } from './articles';
import { ContactButtons } from './contact-details';
import JsonLd from './json-ld';
import Placeholder from './placeholder';
import Quote from './quote';
import { PageHero } from './site-page';

export function formatPrice(lang, amount) {
  return '৳' + new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-IN').format(amount);
}

function Price({ lang, service }) {
  const t = getDictionary(lang).servicePage;
  const { price } = service;
  if (!price) return <p className="price-figure price-on-request">{t.priceOnRequest}</p>;
  const figure = <>
    <span className="price-from">{t.startingFrom}</span>
    <strong>{formatPrice(lang, price.amount)}</strong>
    {price.unit === 'month' && <span className="price-unit">{t.perMonth}</span>}
  </>;
  return <p className="price-figure">{price.confirmed ? figure : <Placeholder lang={lang}>{figure}</Placeholder>}</p>;
}

// Service, offer, and FAQ structured data. Unconfirmed prices stay out of it.
function ServiceData({ lang, service }) {
  if (!siteUrl) return null;
  const url = new URL(serviceUrl(lang, service), siteUrl).href;
  const { price } = service;
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': url + '#service',
        name: service.title,
        description: service.summary,
        serviceType: service.title,
        url,
        inLanguage: lang === 'bn' ? 'bn-BD' : 'en',
        provider: { '@id': new URL('/', siteUrl).href + '#organization' },
        areaServed: { '@type': 'Country', name: 'Bangladesh' },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: service.title, itemListElement: service.items.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) },
        ...(price?.confirmed ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'BDT',
            priceSpecification: { '@type': 'PriceSpecification', minPrice: price.amount, priceCurrency: 'BDT', ...(price.unit === 'month' ? { unitText: 'MONTH' } : {}) },
            availability: 'https://schema.org/InStock',
          },
        } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        inLanguage: lang === 'bn' ? 'bn-BD' : 'en',
        mainEntity: service.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }} />;
}

function Faq({ lang, faqs }) {
  const t = getDictionary(lang).servicePage;
  return <section className="service-section" aria-labelledby="service-faq">
    <h2 id="service-faq">{t.faq}</h2>
    <div className="accordion faq-list">
      {faqs.map(([question, answer], index) => <details name="service-faq" key={question} open={index === 0}>
        <summary><strong>{question}</strong><span className="plus" aria-hidden="true" /></summary>
        <div className="answer"><p>{answer}</p></div>
      </details>)}
    </div>
  </section>;
}

function Related({ lang, service }) {
  const t = getDictionary(lang).servicePage;
  const entries = [...getEntries('work', lang), ...getEntries('insights', lang)]
    .filter((entry) => entry.services.includes(service.id))
    .slice(0, 6);
  if (!entries.length) return null;
  return <section className="service-section" aria-labelledby="service-related">
    <h2 id="service-related">{t.related}</h2>
    <ArticleCards lang={lang} entries={entries} heading="h3" />
  </section>;
}

function ServiceLinks({ lang, list, heading }) {
  return <section className="service-section" aria-labelledby="service-links">
    <h2 id="service-links">{heading}</h2>
    <ul className="service-chips">
      {list.map((entry) => <li key={entry.id}><a href={serviceUrl(lang, entry)}>{entry.title} <span aria-hidden="true">↗</span></a></li>)}
    </ul>
  </section>;
}

export default function ServiceDetail({ lang, service }) {
  const t = getDictionary(lang).servicePage;
  const soon = service.status === 'soon';
  const whatsappText = t.whatsappText(service.title);

  return <>
    <ServiceData lang={lang} service={service} />
    <PageHero lang={lang} section="services" id={service.id} title={service.title} summary={service.summary}>
      {soon && <p className="status-badge">{t.comingSoon}</p>}
      <div className="hero-actions">
        <a className="button primary" href="#quote">{soon ? t.soonButton : t.quoteButton} <span aria-hidden="true">↓</span></a>
        <ContactButtons lang={lang} whatsappText={whatsappText} />
      </div>
    </PageHero>
    <section className="section panel"><div className="wrap service-page">
      <div className="detail-layout">
        <div className="reading">
          <p className="service-intro">{service.intro}</p>
          <h2>{soon ? t.soonTitle : t.included}</h2>
          <ul className="scope-list">{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
          {soon && <p>{t.soonCopy}</p>}
        </div>
        {!soon && <aside className="card price-card" aria-labelledby="service-price">
          <p className="eyebrow" id="service-price"><i /> {t.pricing}</p>
          <Price lang={lang} service={service} />
          {service.priceNote && <p>{service.priceNote}</p>}
          <a className="button primary" href="#quote">{t.quoteButton} <span aria-hidden="true">↓</span></a>
        </aside>}
      </div>

      {service.deliverables && <section className="service-section" aria-labelledby="service-deliverables">
        <h2 id="service-deliverables">{t.whatYouGet}</h2>
        <ul className="deliverable-grid">
          {service.deliverables.map(([title, copy]) => <li className="card" key={title}><h3>{title}</h3><p>{copy}</p></li>)}
        </ul>
      </section>}

      {service.process && <section className="service-section" aria-labelledby="service-process">
        <h2 id="service-process">{t.process}</h2>
        <ol className="process-steps">
          {service.process.map(([title, copy], index) => <li key={title}>
            <span className="count" aria-hidden="true">{digits(lang, String(index + 1).padStart(2, '0'))}</span>
            <h3>{title}</h3><p>{copy}</p>
          </li>)}
        </ol>
      </section>}

      <Faq lang={lang} faqs={service.faqs} />
      <Related lang={lang} service={service} />
      {soon && <ServiceLinks lang={lang} heading={t.otherServices} list={liveServices(lang)} />}
      {!soon && <ServiceLinks lang={lang} heading={t.allServices} list={services(lang).filter((entry) => entry.id !== service.id && entry.status === 'live')} />}
    </div></section>
    <section className="section tinted quote-section"><div className="wrap">
      <Quote lang={lang} service={service.title} />
    </div></section>
  </>;
}
