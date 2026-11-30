import { services, serviceUrl } from '../lib/content';

export default function ServiceGrid({ heading: Heading = 'h3' }) {
  return <div className="cards service-grid">
    {services.map((service, index) => <article className="card service-card" key={service.title}>
      <span className="count" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <Heading><a href={serviceUrl(service)}>{service.title} <span aria-hidden="true">↗</span></a></Heading>
      <p>{service.summary}</p>
    </article>)}
  </div>;
}
