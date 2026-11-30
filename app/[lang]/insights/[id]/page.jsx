import { notFound } from 'next/navigation';
import { ArticleView } from '@/app/articles';
import { pageSeo } from '@/app/site-page';
import { categoryName, entryPath, entrySlugs, getEntry } from '@/lib/articles';

export const dynamicParams = false;

export function generateStaticParams() {
  return entrySlugs('insights').map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { lang, id } = await params;
  const entry = getEntry('insights', lang, id);
  if (!entry) notFound();
  return pageSeo(lang, entry.title, entry.description, entryPath(entry), {
    type: 'article', publishedTime: entry.date, modifiedTime: entry.updated, section: categoryName(lang, entry.category),
  });
}

export default async function Page({ params }) {
  const { lang, id } = await params;
  const entry = getEntry('insights', lang, id);
  if (!entry) notFound();
  return <ArticleView lang={lang} entry={entry} section="insights" />;
}
