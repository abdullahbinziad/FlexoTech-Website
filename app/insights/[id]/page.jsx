import SitePage, { detailParams, pageMetadata } from '../../site-page';

export const dynamicParams = false;

export function generateStaticParams() {
  return detailParams('insights');
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return pageMetadata('insights', id);
}

export default async function Page({ params }) {
  const { id } = await params;
  return <SitePage section="insights" id={id} />;
}
