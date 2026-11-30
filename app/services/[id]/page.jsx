import SitePage, { detailParams, pageMetadata } from '../../site-page';

export const dynamicParams = false;

export function generateStaticParams() {
  return detailParams('services');
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return pageMetadata('services', id);
}

export default async function Page({ params }) {
  const { id } = await params;
  return <SitePage section="services" id={id} />;
}
