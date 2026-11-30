import InsightsList, { listMetadata, listParams } from '@/app/insights-list';

export const dynamicParams = false;

export function generateStaticParams() {
  return listParams();
}

export async function generateMetadata({ params }) {
  const { lang, page } = await params;
  return listMetadata(lang, undefined, Number(page));
}

export default async function Page({ params }) {
  const { lang, page } = await params;
  return <InsightsList lang={lang} page={Number(page)} />;
}
