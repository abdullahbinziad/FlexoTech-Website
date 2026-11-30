import SitePage, { pageMetadata } from '../site-page';

export const metadata = pageMetadata('work');

export default function Page() {
  return <SitePage section="work" />;
}
