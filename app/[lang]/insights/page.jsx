import InsightsList, { listMetadata } from '@/app/insights-list';

export async function generateMetadata({ params }) {
  return listMetadata((await params).lang);
}

export default async function Page({ params }) {
  return <InsightsList lang={(await params).lang} />;
}
