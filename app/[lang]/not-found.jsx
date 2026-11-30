import { lang as rootLang } from 'next/root-params';
import { getDictionary } from '@/lib/dictionary';
import { hasLocale, localize } from '@/lib/i18n';

export default async function NotFound() {
  const value = await rootLang();
  const lang = hasLocale(value) ? value : 'en';
  const t = getDictionary(lang).notFound;
  return <section className="page-hero tinted"><div className="wrap">
    <p className="eyebrow"><i /> 404</p>
    <h1>{t.title}</h1>
    <p>{t.copy}</p>
    <a className="button primary" href={localize(lang, '/')}>{t.button} ↗</a>
  </div></section>;
}
