import './flexotech.css';
import './site-visuals.css';
import './contact-widget.css';
import { services, serviceUrl, siteUrl } from '../lib/content';
import { palette, themeVariables } from '../lib/theme';
import SiteNavigation from './site-navigation';
import ProjectContact from './project-contact';
import SiteHeader from './site-header';

export const viewport = { themeColor: palette.canvas };

export const metadata = {
  title: { default: 'Belful Technologies | Website & Software Development in Bangladesh', template: '%s | Belful Technologies' },
  description: 'Belful Technologies, a Belful Group company, provides website, software, and IT solutions for businesses in Bangladesh.',
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : { robots: { index: false, follow: true } }),
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : {},
  },
  openGraph: { siteName: 'Belful Technologies', type: 'website' },
  icons: { icon: { url: '/icon.svg', type: 'image/svg+xml' } },
};

function Brand() {
  return <a className="brand" href="/" aria-label="Belful Technologies home">
    <svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="19" /><path d="M13 29l6-16h13m-16 8h11M8 26l6-16m14 23 6-16" /></svg>
    Belful Technologies
  </a>;
}

export default function Layout({ children }) {
  return <html lang="en" style={themeVariables}><body id="top">
    <a className="skip" href="#main">Skip to content</a>
    <SiteHeader>
      <Brand />
      <SiteNavigation />
    </SiteHeader>
    <main id="main">{children}</main>
    <footer className="footer">
      <div className="wrap footer-grid">
        <div><Brand /><p>Bangladesh-focused software development.<br />Built for local and international collaboration.</p></div>
        <div><h2>Services</h2>{services.map((service) => <a key={service.title} href={serviceUrl(service)}>{service.title}</a>)}</div>
        <div><h2>Explore</h2><a href="/industries/">Industries</a><a href="/hire/">Hire Developers</a><a href="/work/">Case Studies</a><a href="/insights/">Insights</a></div>
        <div><h2>Company</h2><a href="/about/">About Belful Technologies</a><a href="/contact/">Contact Us</a></div>
      </div>
      <div className="wrap footer-base"><span>© {new Date().getFullYear()} Belful Technologies · A Belful Group company</span><a href="#top">Back to top <span aria-hidden="true">↑</span></a></div>
    </footer>
    <ProjectContact />
  </body></html>;
}
