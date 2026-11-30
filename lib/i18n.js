// English is the primary language and lives at the root (/services/).
// Bangla lives under /bn (/bn/services/). The proxy serves English pages
// from app/[lang] with lang = "en" without showing /en in the address bar.
export const locales = ['en', 'bn'];
export const defaultLocale = 'en';
export const localeCookie = 'lang';

export const htmlLang = { en: 'en', bn: 'bn-BD' };
export const ogLocale = { en: 'en_US', bn: 'bn_BD' };
export const languageNames = { en: 'English', bn: 'বাংলা' };

export const hasLocale = (lang) => locales.includes(lang);

// Turn a site path such as '/contact/' into the path for a language.
export function localize(lang, path) {
  if (lang === defaultLocale || !path.startsWith('/')) return path;
  return path === '/' ? '/' + lang + '/' : '/' + lang + path;
}

// Remove a language prefix: '/bn/contact/' → '/contact/'.
export function stripLocale(path) {
  const match = path.match(/^\/(en|bn)(\/.*)?$/);
  if (!match) return path || '/';
  return match[2] || '/';
}

// Canonical URL and hreflang alternates for a path in a given language.
export function alternates(lang, path) {
  return {
    canonical: localize(lang, path),
    languages: {
      en: path,
      bn: localize('bn', path),
      'x-default': path,
    },
  };
}

const bnDigits = '০১২৩৪৫৬৭৮৯';
export function digits(lang, value) {
  const text = String(value);
  return lang === 'bn' ? text.replace(/[0-9]/g, (d) => bnDigits[d]) : text;
}
