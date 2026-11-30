import { siteUrl } from '@/lib/content';
import { getDictionary } from '@/lib/dictionary';
import { localize } from '@/lib/i18n';

export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

const phone = process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? '+8801772065894';

// Organization and website data for the homepage. Add a street address and
// opening hours here once the Google Business Profile is set up, so both match.
export function organizationData(lang) {
  const t = getDictionary(lang);
  const home = new URL(localize(lang, '/'), siteUrl).href;
  const root = new URL('/', siteUrl).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': root + '#organization',
        name: 'Belful Technologies',
        alternateName: 'বেলফুল টেকনোলজিস',
        url: root,
        logo: new URL('/icon.svg', siteUrl).href,
        description: t.meta.organization,
        parentOrganization: { '@type': 'Organization', name: 'Belful Group' },
        areaServed: { '@type': 'Country', name: 'Bangladesh' },
        address: { '@type': 'PostalAddress', addressCountry: 'BD' },
        knowsLanguage: ['bn', 'en'],
        ...(phone ? { telephone: phone } : {}),
        ...(process.env.NEXT_PUBLIC_CONTACT_EMAIL ? { email: process.env.NEXT_PUBLIC_CONTACT_EMAIL } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': home + '#website',
        url: home,
        name: 'Belful Technologies',
        inLanguage: lang === 'bn' ? 'bn-BD' : 'en',
        publisher: { '@id': root + '#organization' },
      },
    ],
  };
}
