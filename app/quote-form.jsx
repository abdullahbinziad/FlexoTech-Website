'use client';

import { useEffect, useRef, useState } from 'react';

// Quote request form. With a Web3Forms key the request is emailed to Belful;
// without one, or if sending fails, the visitor can send the same text on WhatsApp.
// Field names stay in English so every request reads the same for the team.
export default function QuoteForm({ t, services, service: initialService, whatsappNumber, formKey, id = 'quote' }) {
  const form = useRef(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('idle');
  const [service, setService] = useState(initialService ?? '');

  useEffect(() => {
    setReady(true);
    // /contact/?service=website-development#quote preselects the service.
    const fromUrl = new URLSearchParams(window.location.search).get('service');
    const match = services.find((entry) => entry.id === fromUrl);
    if (match && !initialService) setService(match.title);
  }, [services, initialService]);

  function fields() {
    const data = new FormData(form.current);
    return [
      ['Name', data.get('name')],
      ['Phone', data.get('phone')],
      ['Email', data.get('email')],
      ['Business', data.get('company')],
      ['Service', data.get('service') || t.notSure],
      ['Budget', data.get('budget')],
      ['Timeline', data.get('timeline')],
      ['Details', data.get('details')],
    ].filter(([, value]) => value);
  }

  function sendWhatsApp() {
    if (!form.current.reportValidity()) return;
    const text = t.whatsappIntro + '\n\n' + fields().map(([label, value]) => label + ': ' + value).join('\n');
    window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!formKey) {
      sendWhatsApp();
      return;
    }
    setStatus('sending');
    try {
      const data = new FormData(form.current);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: formKey,
          subject: t.subject + ': ' + (data.get('service') || t.notSure),
          from_name: 'Belful Technologies website',
          botcheck: data.get('botcheck') ? true : '',
          ...(data.get('email') ? { replyto: data.get('email') } : {}),
          ...Object.fromEntries(fields()),
          Page: window.location.href,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.current.reset();
      setService('');
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  const label = (text, required) => <span>{text}{required && <abbr title={t.required} aria-hidden="true"> *</abbr>}</span>;

  return <form className="brief quote-form" id={id} ref={form} onSubmit={handleSubmit}>
    <p className="eyebrow"><i /> {t.eyebrow}</p>
    <h2>{t.title}</h2>
    <p>{t.intro}</p>
    <fieldset disabled={!ready || status === 'sending'}>
      <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="brief-row">
        <label>{label(t.name, true)} <input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>{label(t.phone, true)} <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={30} pattern="[0-9+()\-\s]{7,30}" /></label>
      </div>
      <div className="brief-row">
        <label>{label(t.email)} <input name="email" type="email" autoComplete="email" maxLength={254} /></label>
        <label>{label(t.company)} <input name="company" autoComplete="organization" maxLength={160} /></label>
      </div>
      <label>{label(t.service)} <select name="service" value={service} onChange={(event) => setService(event.target.value)}>
        <option value="">{t.notSure}</option>
        {services.map((entry) => <option key={entry.id} value={entry.title}>{entry.title}</option>)}
      </select></label>
      <div className="brief-row">
        <label>{label(t.budget)} <select name="budget" defaultValue={t.budgets[0]}>
          {t.budgets.map((option) => <option key={option}>{option}</option>)}
        </select></label>
        <label>{label(t.timeline)} <select name="timeline" defaultValue={t.timelines[0]}>
          {t.timelines.map((option) => <option key={option}>{option}</option>)}
        </select></label>
      </div>
      <label>{label(t.details, true)} <textarea name="details" required rows={5} maxLength={2000} placeholder={t.detailsHint} /></label>
      <div className="quote-actions">
        <button className="button primary" type="submit">
          {status === 'sending' ? t.sending : formKey ? t.submit : t.whatsappOnly} <span aria-hidden="true">↗</span>
        </button>
        {formKey && whatsappNumber && <button className="button outline" type="button" onClick={sendWhatsApp}>{t.whatsapp}</button>}
      </div>
    </fieldset>
    <p className="quote-status" role="status" aria-live="polite">
      {status === 'sent' && t.sent}
      {status === 'failed' && t.failed}
    </p>
    <p className="quote-privacy">{t.privacy}</p>
    <noscript>{t.noscript}</noscript>
  </form>;
}
