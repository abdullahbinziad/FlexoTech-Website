import InsightsList, { listMetadata, listParams } from '@/app/insights-list';
import { usedCategories } from '@/lib/articles';

export const dynamicParams = false;

export function generateStaticParams() {
  return usedCategories().flatMap((category) => listParams(category).map(({ page }) => ({ category, page })));
}

export async function generateMetadata({ params }) {
  const { lang, category, page } = await params;
  return listMetadata(lang, category, Number(page));
}

export default async function Page({ params }) {
  const { lang, category, page } = await params;
  return <InsightsList lang={lang} category={category} page={Number(page)} />;
}
