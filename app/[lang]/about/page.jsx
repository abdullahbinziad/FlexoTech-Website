import AboutPage from '@/app/about-page';
import { pageMetadata } from '@/app/site-page';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, 'about');
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <AboutPage lang={lang} />;
}
