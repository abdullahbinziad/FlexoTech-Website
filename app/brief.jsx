'use client';

import { useEffect, useState } from 'react';
import { email } from '@/lib/content';

// Field names stay in English so every brief reads the same for the team.
export default function Brief({ t, services }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const brief = Array.from(formData, ([label, value]) => label + ': ' + value).join('\n\n');
    if (email) {
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(t.subject) + '&body=' + encodeURIComponent(brief);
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
    <p>{email ? t.intro[0] : t.intro[1]}</p>
    <fieldset disabled={!ready}>
    <div className="brief-row">
      <label>{t.name} <input name="Name" autoComplete="name" required maxLength={120} /></label>
      <label>{t.email} <input name="Email" type="email" autoComplete="email" required maxLength={254} /></label>
    </div>
    <label>{t.service} <select name="Service" defaultValue={t.notSure}>
      <option>{t.notSure}</option>{services.map((title) => <option key={title}>{title}</option>)}
    </select></label>
    <label>{t.goals} <textarea name="Project goals" required rows={5} maxLength={1200} /></label>
    <button className="button primary" type="submit">{email ? t.submit[0] : t.submit[1]} <span aria-hidden="true">↗</span></button>
    </fieldset>
    {email && <p>{t.orEmail} <a className="text-link" href={'mailto:' + email}>{email}</a>.</p>}
    <noscript>{t.noscript}</noscript>
  </form>;
}
