import { services, serviceUrl } from '@/lib/content';
import { digits } from '@/lib/i18n';

export default function ServiceGrid({ lang, heading: Heading = 'h3' }) {
  return <div className="cards service-grid">
    {services(lang).map((service, index) => <article className="card service-card" key={service.id}>
      <span className="count" aria-hidden="true">{digits(lang, String(index + 1).padStart(2, '0'))}</span>
      <Heading><a href={serviceUrl(lang, service)}>{service.title} <span aria-hidden="true">↗</span></a></Heading>
      <p>{service.summary}</p>
    </article>)}
  </div>;
}
