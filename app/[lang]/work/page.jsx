import { ArticleCards } from '@/app/articles';
import SitePage, { PageHero, pageMetadata } from '@/app/site-page';
import { getEntries } from '@/lib/articles';
import { getDictionary } from '@/lib/dictionary';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata(lang, 'work');
}

// Shows case studies from content/work once there are any.
export default async function Page({ params }) {
  const { lang } = await params;
  const entries = getEntries('work', lang);
  if (!entries.length) return <SitePage lang={lang} section="work" />;
  const [title, summary] = getDictionary(lang).pages.work;
  return <>
    <PageHero lang={lang} section="work" title={title} summary={summary} />
    <section className="section panel"><div className="wrap"><ArticleCards lang={lang} entries={entries} /></div></section>
  </>;
}
