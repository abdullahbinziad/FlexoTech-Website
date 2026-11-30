import { notFound } from 'next/navigation';
import { services } from '@/lib/content';
import ServiceDetail from '@/app/service-detail';
import { detailParams, pageMetadata } from '@/app/site-page';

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
  const service = services(lang).find((entry) => entry.id === id);
  if (!service) notFound();
  return <ServiceDetail lang={lang} service={service} />;
}
