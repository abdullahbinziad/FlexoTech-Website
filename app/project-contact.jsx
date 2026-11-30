import { getDictionary } from '@/lib/dictionary';

const whatsappNumber = (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? '+8801772065894')
  .replace(/[+\s()-]/g, '');
const whatsappUrl = /^[1-9]\d{6,14}$/.test(whatsappNumber) ? 'https://wa.me/' + whatsappNumber : null;
const bookingLink = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim();
const calendlyUrl = bookingLink && URL.canParse(bookingLink) && new URL(bookingLink).protocol === 'https:'
  ? bookingLink
  : null;
const ceoPhoto = process.env.NEXT_PUBLIC_CEO_PHOTO?.trim();
const photoUrl = ceoPhoto?.startsWith('/') && !ceoPhoto.startsWith('//') ? ceoPhoto : '/ceo.webp';

function ContactOption({ title, href, description, children }) {
  const content = <>
    <span className="project-contact-icon" aria-hidden="true">{children}</span>
    <strong>{title}</strong>
    {description && <small>{description}</small>}
  </>;

  return href
    ? <a className="project-contact-option" href={href} target="_blank" rel="noopener noreferrer">
      {content}<span className="project-contact-arrow" aria-hidden="true">↗</span>
    </a>
    : <div className="project-contact-option" aria-disabled="true">{content}</div>;
}

export default function ProjectContact({ lang }) {
  const t = getDictionary(lang).contactWidget;
  return <div className="project-contact">
    <button type="button" className="project-contact-trigger" popoverTarget="project-contact-options" aria-label={t.label}>
      <img className="project-contact-avatar" src={photoUrl} alt="" width="32" height="32" />
      <span className="project-contact-label" aria-hidden="true">
        {t.rotating.map((text) => <span key={text}>{text}</span>)}
      </span>
      <span className="project-contact-chevron" aria-hidden="true" />
    </button>
    <div className="project-contact-popover" id="project-contact-options" popover="auto" role="region" aria-label={t.region}>
      <ContactOption title="WhatsApp" href={whatsappUrl} description={!whatsappUrl && t.soon}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.3-4.2A8 8 0 1 1 20 11.5Z" /><path d="M9 9h.01M12 12h.01M15 15h.01" strokeWidth="2.5" />
        </svg>
      </ContactOption>
      <ContactOption title="Calendly" href={calendlyUrl} description={!calendlyUrl && t.soon}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="5.5" width="17" height="15" rx="2" /><path d="M7.5 3.5v4m9-4v4M4 10h16m-11 5 2 2 4-4" />
        </svg>
      </ContactOption>
    </div>
  </div>;
}
