import { company, displayPhone, mapEmbedUrl, mapLink, phoneLink, whatsappLink } from '@/lib/company';
import { getDictionary } from '@/lib/dictionary';
import { digits } from '@/lib/i18n';
import Placeholder from './placeholder';

// Bangladeshi mobile numbers read best as +880 1XXX-XXXXXX.
export function formatPhone(lang, value) {
  const number = value.replace(/[^\d]/g, '');
  const text = /^8801\d{9}$/.test(number) ? '+880 ' + number.slice(3, 7) + '-' + number.slice(7) : displayPhone(value);
  return digits(lang, text);
}

const icons = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  whatsapp: 'M20 11.5a8 8 0 0 1-11.9 7L4 20l1.3-4.2A8 8 0 1 1 20 11.5Z',
  email: 'M3 6h18v12H3zM3 7l9 6 9-6',
  address: 'M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  hours: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
};

export function ContactIcon({ name }) {
  return <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

// Phone, WhatsApp, email, address, and hours, with placeholders for missing details.
export function ContactList({ lang, compact }) {
  const t = getDictionary(lang).contactInfo;
  const missing = (key) => <Placeholder lang={lang}>{t.placeholders[key]}</Placeholder>;
  const rows = [
    ['phone', t.phone, company.phone ? <a href={phoneLink}>{formatPhone(lang, company.phone)}</a> : missing('phone')],
    ['whatsapp', t.whatsapp, whatsappLink() ? <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{formatPhone(lang, company.whatsapp)}</a> : missing('phone')],
    ['email', t.email, company.email ? <a href={'mailto:' + company.email}>{company.email}</a> : missing('email')],
    ['address', t.address, company.address[lang] || missing('address')],
    ...(compact ? [] : [['hours', t.hours, company.hours[lang] || missing('hours')]]),
  ];
  return <dl className={compact ? 'contact-list contact-list-compact' : 'contact-list'}>
    {rows.map(([key, label, value]) => <div key={key}>
      <dt><ContactIcon name={key} /><span>{label}</span></dt>
      <dd>{value}</dd>
    </div>)}
  </dl>;
}

export function ContactButtons({ lang, whatsappText }) {
  const t = getDictionary(lang).contactInfo;
  const chat = whatsappLink(whatsappText);
  return <div className="contact-buttons">
    {chat && <a className="button whatsapp" href={chat} target="_blank" rel="noopener noreferrer"><ContactIcon name="whatsapp" /> {t.chat}</a>}
    {phoneLink && <a className="button outline" href={phoneLink}><ContactIcon name="phone" /> {t.call}</a>}
  </div>;
}

export function OfficeMap({ lang }) {
  const t = getDictionary(lang).contactInfo;
  if (!mapEmbedUrl) {
    return <div className="map-frame map-placeholder"><ContactIcon name="address" /><Placeholder lang={lang}>{t.mapPlaceholder}</Placeholder></div>;
  }
  return <figure className="map-figure">
    <iframe className="map-frame" src={mapEmbedUrl} title={t.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    <figcaption><a className="text-link" href={mapLink} target="_blank" rel="noopener noreferrer">{t.directions} ↗</a></figcaption>
  </figure>;
}
