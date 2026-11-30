import SitePage, { detailParams, pageMetadata } from '@/app/site-page';

export const dynamicParams = false;

export function generateStaticParams() {
  return detailParams('insights');
}

export async function generateMetadata({ params }) {
  const { lang, id } = await params;
  return pageMetadata(lang, 'insights', id);
}

export default async function Page({ params }) {
  const { lang, id } = await params;
  return <SitePage lang={lang} section="insights" id={id} />;
}
