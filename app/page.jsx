import { guides, guideUrl, industries, industryUrl, services, serviceUrl, siteUrl } from '../lib/content';
import ClientLogos from './client-logos';
import HeroHeadline from './hero-headline';
import IndustryIcon from './industry-icon';
import Technologies from './technologies';
import './industry-directory.css';
import './approach.css';

export const metadata = siteUrl ? { alternates: { canonical: '/' } } : {};

const steps = [
  ['Discover', 'Understand the business problem, constraints, and people who will use the product.'],
  ['Define', 'Agree on scope, priorities, and what a successful first release looks like.'],
  ['Deliver', 'Build in reviewable increments and prepare the handover for the people running it.'],
];

const questions = [
  ['Can we start with a small project?', 'Start with one site or one workflow. A focused scope makes it easier to review the work and decide what to build next.'],
  ['What affects the price and timeline?', 'The number of workflows, integrations, content requirements, and review rounds all affect the estimate. Start with a brief so those factors can be scoped.'],
  ['Can the project support Bangla and English?', 'Plan both languages during discovery. Account for content ownership, translated interface labels, and how each language appears on mobile.'],
  ['What should we prepare for a project discussion?', 'Bring your goals, the audience, any existing site or software, and the target timeline. Share examples that illustrate what you want to improve.'],
];

export default function Home() {
  return <>
    {siteUrl && <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Flexo IT Solutions',
        parentOrganization: { '@type': 'Organization', name: 'Belful Technologies', parentOrganization: { '@type': 'Organization', name: 'Belful Group' } },
        url: new URL('/', siteUrl).href,
        description: 'Bangladesh-focused software design and development company.',
      }).replace(/</g, '\\u003c'),
    }} />}
    <HeroHeadline />
    <div className="signal"><div className="wrap signal-inner"><span>Based in Bangladesh</span><span>Design & Engineering</span><span>Local & Global Projects</span></div></div>
    <ClientLogos />
    <section className="section panel" id="services">
      <div className="wrap">
        <p className="eyebrow"><i /> What we do</p>
        <h2>Design and engineering<br /> for digital products</h2>
        <div className="services-layout">
          <div className="accordion service-accordion">
            {services.map((service, index) => <details name="home-services" key={service.title} open={index === 0}>
              <summary><span className="count" aria-hidden="true">0{index + 1}</span><strong>{service.title}</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer">
                <p>{service.summary}</p>
                <a className="text-link" href={serviceUrl(service)}>Explore {service.title} <span aria-hidden="true">↗</span></a>
              </div>
            </details>)}
          </div>
          <img className="editorial-image" src="/images/design-to-development.webp" width="960" height="720" alt="A paper wireframe next to the finished software interface" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
    <section className="section industry-expertise" id="industry-expertise" aria-labelledby="industry-expertise-title">
      <div className="wrap">
        <div className="industry-expertise-intro">
          <p className="eyebrow"><i /> 02 / Our Industry Expertise</p>
          <h2 id="industry-expertise-title">Custom software for the way your industry works</h2>
          <p>From booking and delivery to payments and patient appointments, explore the workflows we can help you improve.</p>
        </div>
        <ul className="industry-expertise-grid">
          {industries.map(([name]) => (
            <li key={name}>
              <a href={industryUrl(name)}>
                <span className="industry-expertise-icon-tile"><IndustryIcon name={name} /></span>
                <h3>{name}</h3>
                <svg className="industry-expertise-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 18 18 6M8 6h10v10" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <div className="industry-expertise-action">
          <a className="button outline" href="/industries/">Explore All Industries <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
    <section className="section approach" id="our-approach" aria-labelledby="approach-title">
      <div className="wrap">
        <p className="eyebrow"><i /> 03 / Our approach</p>
        <h2 id="approach-title">From scope to launch</h2>
        <ol className="approach-steps">
          {steps.map(([title, copy], index) => (
            <li key={title}>
              <span className="count" aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <a className="button outline approach-link" href="/work/">Visit Case Studies <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <Technologies />
    <section className="section tinted"><div className="wrap two-columns about-band">
      <div>
        <p className="eyebrow"><i /> 04 / About Flexo IT Solutions</p>
        <h2>Rooted in Bangladesh.<br /> Open to the world.</h2>
        <p className="intro">We’re building Flexo IT Solutions around the needs of Bangladeshi businesses, with a delivery model designed to work across borders.</p>
        <a className="button outline" href="/about/">About Flexo IT Solutions</a>
      </div>
      <figure className="editorial-figure">
        <img className="editorial-image" src="/images/bangladesh-collaboration.webp" width="960" height="720" alt="Illustrative scene of software professionals reviewing a prototype in Dhaka" loading="lazy" decoding="async" />
        <figcaption>AI-generated illustration of a software workspace in Dhaka.</figcaption>
      </figure>
    </div></section>
    <section className="section panel"><div className="wrap two-columns">
      <div><p className="eyebrow"><i /> 05 / Planning your project</p><h2>Frequently asked questions</h2></div>
      <div className="accordion">{questions.map(([question, answer]) => <details key={question}><summary><strong>{question}</strong><span className="plus" aria-hidden="true" /></summary><div className="answer"><p>{answer}</p></div></details>)}</div>
    </div></section>
    <section className="section panel insights"><div className="wrap">
      <p className="eyebrow"><i /> 06 / Insights</p><h2>Before you build</h2>
      <div className="cards guide-cards">{guides.map((guide) => <article className="card" key={guide.title}><h3><a href={guideUrl(guide)}>{guide.title} <span aria-hidden="true">↗</span></a></h3><p>{guide.summary}</p></article>)}</div>
      <a className="text-link" href="/insights/">All insights <span aria-hidden="true">↗</span></a>
    </div></section>
    <section className="section cta"><div className="wrap two-columns"><h2>What are you<br /> working on?</h2><a className="button primary" href="/contact/">Prepare Your Project Brief <span aria-hidden="true">↗</span></a></div></section>
  </>;
}
