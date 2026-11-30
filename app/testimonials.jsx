import { company } from '@/lib/company';
import { getDictionary } from '@/lib/dictionary';
import { testimonials } from '@/lib/testimonials';
import Placeholder from './placeholder';

// Real client reviews from lib/testimonials.js. Until there are any, the section
// shows marked placeholder cards so the layout can be reviewed.
export default function Testimonials({ lang }) {
  const t = getDictionary(lang).testimonials;
  const google = company.profiles.googleBusiness;
  return <section className="section testimonials" aria-labelledby="testimonials-title"><div className="wrap">
    <p className="eyebrow"><i /> {t.eyebrow}</p>
    <h2 id="testimonials-title">{t.title}</h2>
    {testimonials.length > 0
      ? <ul className="testimonial-grid">
        {testimonials.map((review) => <li className="card testimonial" key={review.name}>
          <figure>
            {review.rating && <p className="stars" aria-label={review.rating + ' / 5'}>{'★'.repeat(review.rating)}</p>}
            <blockquote><p>{review.quote[lang]}</p></blockquote>
            <figcaption><strong>{review.name}</strong><span>{[review.role?.[lang], review.company].filter(Boolean).join(', ')}</span></figcaption>
          </figure>
        </li>)}
      </ul>
      : <ul className="testimonial-grid">
        {[1, 2, 3].map((slot) => <li className="card testimonial testimonial-empty" key={slot}>
          <p className="stars" aria-hidden="true">☆☆☆☆☆</p>
          <Placeholder lang={lang} block>{slot === 1 ? t.placeholderCopy : t.placeholderTitle}</Placeholder>
        </li>)}
      </ul>}
    {google && <a className="text-link" href={google} target="_blank" rel="noopener noreferrer">{t.google} ↗</a>}
  </div></section>;
}
