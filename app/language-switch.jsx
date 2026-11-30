'use client';

import { usePathname } from 'next/navigation';
import { localeCookie, localize, stripLocale } from '@/lib/i18n';

// Links to the same page in the other language and remembers the choice,
// so visitors from Bangladesh who pick English are not sent back to /bn.
export default function LanguageSwitch({ lang, label, children }) {
  const target = lang === 'bn' ? 'en' : 'bn';
  const path = stripLocale(usePathname() || '/');

  function remember() {
    document.cookie = localeCookie + '=' + target + '; path=/; max-age=31536000; samesite=lax';
  }

  return <a className="language-switch" href={localize(target, path)} hrefLang={target} lang={target}
    aria-label={label} onClick={remember}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" />
    </svg>
    {children}
  </a>;
}
