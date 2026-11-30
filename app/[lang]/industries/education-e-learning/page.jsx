import { pageSeo } from '../../../site-page';
import * as en from './en';
import * as bn from './bn';

const pages = { en, bn };

export async function generateMetadata({ params }) {
  const { meta } = pages[(await params).lang];
  return pageSeo(meta.lang, meta.seoTitle, meta.description, '/industries/education-e-learning/');
}

export default async function Page({ params }) {
  const { default: Content } = pages[(await params).lang];
  return <Content />;
}
