import { company } from '@/lib/company';
import { siteUrl } from '@/lib/content';
import { getDictionary } from '@/lib/dictionary';
import { localize } from '@/lib/i18n';

export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}


// Organization and website data for the homepage. The address, phone, and profile
// links come from lib/company.js; keep them identical to the Google Business Profile.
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
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'BD',
          addressLocality: company.city,
          ...(company.address.en ? { streetAddress: company.address.en } : {}),
        },
        knowsLanguage: ['bn', 'en'],
        telephone: company.phone || company.whatsapp,
        ...(company.email ? { email: company.email } : {}),
        ...(Object.values(company.profiles).some(Boolean) ? { sameAs: Object.values(company.profiles).filter(Boolean) } : {}),
        ...(company.tradeLicense ? { identifier: { '@type': 'PropertyValue', name: 'Trade License', value: company.tradeLicense } } : {}),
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
