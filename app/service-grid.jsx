import { services, serviceUrl } from '@/lib/content';
import { getDictionary } from '@/lib/dictionary';
import { digits } from '@/lib/i18n';
import Placeholder from './placeholder';
import { formatPrice } from './service-detail';

function Card({ lang, service, index, Heading }) {
  const t = getDictionary(lang).servicePage;
  const { price } = service;
  const from = price && <>{t.startingFrom} {formatPrice(lang, price.amount)}{price.unit === 'month' ? ' ' + t.perMonth : ''}</>;
  return <article className="card service-card">
    <span className="count" aria-hidden="true">{digits(lang, String(index + 1).padStart(2, '0'))}</span>
    {service.status === 'soon' && <span className="status-badge">{t.comingSoon}</span>}
    <Heading><a href={serviceUrl(lang, service)}>{service.title} <span aria-hidden="true">↗</span></a></Heading>
    <p>{service.summary}</p>
    {from && <p className="service-price">{price.confirmed ? from : <Placeholder lang={lang}>{from}</Placeholder>}</p>}
  </article>;
}

export default function ServiceGrid({ lang, heading: Heading = 'h3' }) {
  const t = getDictionary(lang).servicePage;
  const all = services(lang);
  const live = all.filter((service) => service.status === 'live');
  const soon = all.filter((service) => service.status === 'soon');
  return <>
    <div className="cards service-grid">
      {live.map((service, index) => <Card key={service.id} lang={lang} service={service} index={index} Heading={Heading} />)}
    </div>
    {soon.length > 0 && <>
      <h2 className="service-group-title">{t.soonGroup}</h2>
      <div className="cards service-grid">
        {soon.map((service, index) => <Card key={service.id} lang={lang} service={service} index={live.length + index} Heading={Heading} />)}
      </div>
    </>}
  </>;
}
