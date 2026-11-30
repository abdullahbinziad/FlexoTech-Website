import { formKey, whatsappNumber } from '@/lib/company';
import { services } from '@/lib/content';
import { getDictionary } from '@/lib/dictionary';
import QuoteForm from './quote-form';

// Server wrapper so the client form receives only one language's text.
export default function Quote({ lang, service, id }) {
  return <QuoteForm t={getDictionary(lang).quote} services={services(lang).map(({ id: value, title }) => ({ id: value, title }))}
    service={service} whatsappNumber={whatsappNumber} formKey={formKey} id={id} />;
}
