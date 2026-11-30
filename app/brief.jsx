'use client';

import { useEffect, useState } from 'react';
import { email, services } from '../lib/content';

export default function Brief() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const brief = Array.from(formData, ([label, value]) => label + ': ' + value).join('\n\n');
    if (email) {
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Belful Technologies project brief') + '&body=' + encodeURIComponent(brief);
      return;
    }
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = 'belful-technologies-project-brief.txt';
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <form className="brief" onSubmit={handleSubmit}>
    <p>{email ? 'Open your email app with a draft you can review and send.' : 'Download your brief to keep or share. Your information stays in your browser.'}</p>
    <fieldset disabled={!ready}>
    <div className="brief-row">
      <label>Full name <input name="Name" autoComplete="name" required maxLength={120} /></label>
      <label>Work email <input name="Email" type="email" autoComplete="email" required maxLength={254} /></label>
    </div>
    <label>Service <select name="Service" defaultValue="Not sure yet">
      <option>Not sure yet</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}
    </select></label>
    <label>Project goals <textarea name="Project goals" required rows={5} maxLength={1200} /></label>
    <button className="button primary" type="submit">{email ? 'Open Email Draft' : 'Download Project Brief'} <span aria-hidden="true">↗</span></button>
    </fieldset>
    {email && <p>Or email us at <a className="text-link" href={'mailto:' + email}>{email}</a>.</p>}
    <noscript>Enable JavaScript to prepare your project brief.</noscript>
  </form>;
}
