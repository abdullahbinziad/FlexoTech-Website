import SitePage, { pageMetadata } from '../site-page';

export const metadata = pageMetadata('insights');

export default function Page() {
  return <SitePage section="insights" />;
}
