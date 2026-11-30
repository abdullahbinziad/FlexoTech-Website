import '@/app/flexotech.css';
import '@/app/site-visuals.css';
import '@/app/contact-widget.css';
import '@/app/trust.css';
import { notFound } from 'next/navigation';
import { Hind_Siliguri, Inter } from 'next/font/google';
import { industries, industryUrl, roles, services, serviceUrl, siteUrl } from '@/lib/content';
import { getDictionary } from '@/lib/dictionary';
import { alternates, hasLocale, htmlLang, localize, locales, ogLocale } from '@/lib/i18n';
import { palette, themeVariables } from '@/lib/theme';
import SiteNavigation from '@/app/site-navigation';
import ProjectContact from '@/app/project-contact';
import SiteHeader from '@/app/site-header';
import LanguageSwitch from '@/app/language-switch';
import { feedTypes, ogImage } from '@/app/site-page';
import BrandMark from '@/app/brand-mark';
import { ContactList } from '@/app/contact-details';

// Fonts are downloaded at build time and served from our own domain, so visitors
// get them without installing anything and no request goes to Google.
// Bangla glyphs load only on pages that contain Bangla text (unicode-range).
const latin = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-latin' });
const bengali = Hind_Siliguri({ subsets: ['bengali'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-bengali' });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport = { themeColor: palette.canvas };

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang);
  return {
    title: { default: t.meta.title, template: '%s | Belful Technologies' },
    description: t.meta.description,
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : { robots: { index: false, follow: true } }),
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : {},
    },
    openGraph: {
      siteName: 'Belful Technologies',
      type: 'website',
      locale: ogLocale[lang],
      alternateLocale: locales.filter((other) => other !== lang).map((other) => ogLocale[other]),
      images: [ogImage(lang)],
    },
    twitter: { card: 'summary_large_image', images: [ogImage(lang).url] },
    icons: { icon: { url: '/icon.svg', type: 'image/svg+xml' } },
    ...(siteUrl ? { alternates: { ...alternates(lang, '/'), types: feedTypes(lang) } } : {}),
  };
}

function Brand({ lang, label }) {
  return <a className="brand" href={localize(lang, '/')} aria-label={label}>
    <BrandMark />
    Belful Technologies
  </a>;
}

export default async function Layout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const link = (path) => localize(lang, path);
  const switcher = <LanguageSwitch lang={lang} label={t.language.switchLabel}>{t.language.switchTo}</LanguageSwitch>;

  return <html lang={htmlLang[lang]} className={`${latin.variable} ${bengali.variable}`} style={themeVariables}><body id="top">
    <a className="skip" href="#main">{t.skip}</a>
    <SiteHeader>
      <Brand lang={lang} label={t.brand.home} />
      <SiteNavigation lang={lang} t={t.nav} roles={roles(lang)}
        services={services(lang).map((service) => ({
          title: service.title,
          summary: (service.status === 'soon' ? t.servicePage.comingSoon + ' · ' : '') + service.items.slice(0, 3).join(' · '),
          icon: service.icon,
          category: service.category,
          href: serviceUrl(lang, service),
        }))}
        industries={industries(lang).map((industry) => ({ ...industry, href: industryUrl(lang, industry) }))}>
        {switcher}
      </SiteNavigation>
      {switcher}
    </SiteHeader>
    <main id="main">{children}</main>
    <footer className="footer">
      <div className="wrap footer-grid">
        <div><Brand lang={lang} label={t.brand.home} /><p>{t.footer.tagline[0]}<br />{t.footer.tagline[1]}</p>
          <h2>{t.footer.contact}</h2><ContactList lang={lang} compact />
        </div>
        <div><h2>{t.footer.services}</h2>{services(lang).map((service) => <a key={service.id} href={serviceUrl(lang, service)}>{service.title}</a>)}</div>
        <div><h2>{t.footer.explore}</h2>{t.footer.links.map(([label, path]) => <a key={path} href={link(path)}>{label}</a>)}</div>
        <div><h2>{t.footer.company}</h2>{t.footer.companyLinks.map(([label, path]) => <a key={path} href={link(path)}>{label}</a>)}</div>
      </div>
      <div className="wrap footer-base"><span>© {new Date().getFullYear()} Belful Technologies · {t.brand.group}</span><a href="#top">{t.footer.backToTop} <span aria-hidden="true">↑</span></a></div>
    </footer>
    <ProjectContact lang={lang} />
  </body></html>;
}
