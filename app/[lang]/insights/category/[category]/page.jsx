import InsightsList, { listMetadata } from '@/app/insights-list';
import { usedCategories } from '@/lib/articles';

export const dynamicParams = false;

export function generateStaticParams() {
  return usedCategories().map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const { lang, category } = await params;
  return listMetadata(lang, category);
}

export default async function Page({ params }) {
  const { lang, category } = await params;
  return <InsightsList lang={lang} category={category} />;
}
