import SitePage, { pageMetadata } from '@/app/site-page';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, 'services');
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <SitePage lang={lang} section="services" />;
}
