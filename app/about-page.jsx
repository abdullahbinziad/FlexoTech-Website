import { company } from '@/lib/company';
import { getDictionary } from '@/lib/dictionary';
import { localize } from '@/lib/i18n';
import ClientLogos from './client-logos';
import { formatPhone } from './contact-details';
import Placeholder from './placeholder';
import { PageHero } from './site-page';
import Testimonials from './testimonials';

export default function AboutPage({ lang }) {
  const t = getDictionary(lang);
  const a = t.about;
  const [title, summary] = t.pages.about;
  const link = (path) => localize(lang, path);
  const missing = <Placeholder lang={lang}>{a.toAdd}</Placeholder>;
  const details = [
    [a.legalName, company.legalName],
    [a.parent, company.parent],
    [a.tradeLicense, company.tradeLicense],
    [a.registration, company.registration],
    [a.tin, company.tin],
    [a.bin, company.bin],
    [a.founded, company.founded],
    [t.contactInfo.address, company.address[lang]],
    [t.contactInfo.phone, company.phone && formatPhone(lang, company.phone)],
    [t.contactInfo.email, company.email],
  ];

  return <>
    <PageHero lang={lang} section="about" title={title} summary={summary} />
    <section className="section panel"><div className="wrap detail-layout">
      <div className="reading">
        {t.page.about.map(([heading, copy]) => <div key={heading}><h2>{heading}</h2><p>{copy}</p></div>)}
      </div>
      <figure className="editorial-figure">
        <img className="editorial-image" src="/images/bangladesh-collaboration.webp" width="960" height="720" alt={t.home.dhakaAlt} loading="lazy" decoding="async" />
        <figcaption>{t.home.dhakaCaption}</figcaption>
      </figure>
    </div></section>

    <section className="section tinted" aria-labelledby="about-group"><div className="wrap two-columns">
      <div>
        <p className="eyebrow"><i /> {a.groupEyebrow}</p>
        <h2 id="about-group">{a.groupTitle}</h2>
      </div>
      <div className="reading">
        <p>{a.groupCopy}</p>
        <Placeholder lang={lang} block>{a.groupPlaceholder}</Placeholder>
      </div>
    </div></section>

    <section className="section panel" aria-labelledby="about-lines"><div className="wrap">
      <h2 id="about-lines">{a.linesTitle}</h2>
      <ul className="deliverable-grid about-lines">
        {a.lines.map(([heading, copy, path]) => <li className="card" key={heading}>
          <h3><a href={link(path)}>{heading} <span aria-hidden="true">↗</span></a></h3><p>{copy}</p>
        </li>)}
      </ul>
      <h2 className="about-subhead">{a.valuesTitle}</h2>
      <ol className="process-steps">
        {a.values.map(([heading, copy]) => <li key={heading}><h3>{heading}</h3><p>{copy}</p></li>)}
      </ol>
    </div></section>

    <section className="section panel team-section" aria-labelledby="about-team"><div className="wrap">
      <h2 id="about-team">{a.teamTitle}</h2>
      <Placeholder lang={lang} block>{a.teamPlaceholder}</Placeholder>
      <ul className="team-grid">
        {a.teamSlots.map((role) => <li className="card team-card" key={role}>
          <span className="team-photo" aria-hidden="true" />
          <strong>{missing}</strong>
          <span>{role}</span>
        </li>)}
      </ul>
    </div></section>

    <section className="section tinted" aria-labelledby="about-details"><div className="wrap two-columns">
      <h2 id="about-details">{a.detailsTitle}</h2>
      <dl className="company-details">
        {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || missing}</dd></div>)}
      </dl>
    </div></section>

    <Testimonials lang={lang} />
    <ClientLogos t={t.clients} />

    <section className="section cta"><div className="wrap two-columns">
      <h2>{t.home.ctaTitle[0]}<br /> {t.home.ctaTitle[1]}</h2>
      <a className="button primary" href={link('/contact/')}>{t.home.ctaButton} <span aria-hidden="true">↗</span></a>
    </div></section>
  </>;
}
