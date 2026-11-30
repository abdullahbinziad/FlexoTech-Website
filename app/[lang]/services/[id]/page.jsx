import SitePage, { detailParams, pageMetadata } from '@/app/site-page';

export const dynamicParams = false;

export function generateStaticParams() {
  return detailParams('services');
}

export async function generateMetadata({ params }) {
  const { lang, id } = await params;
  return pageMetadata(lang, 'services', id);
}

export default async function Page({ params }) {
  const { lang, id } = await params;
  return <SitePage lang={lang} section="services" id={id} />;
}
