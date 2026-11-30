import SitePage, { pageMetadata } from '../site-page';

export const metadata = pageMetadata('services');

export default function Page() {
  return <SitePage section="services" />;
}
