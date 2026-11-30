// Belful theme system. Every color, font and corner radius on the site comes from here.
// To retheme the whole site, change `activeTheme` below (or set SITE_THEME on Vercel).
// Each token becomes a CSS variable on <html>, e.g. `accent` → var(--accent).
//
// Token guide:
//   accent / accent-hover / on-accent   brand color: buttons, links, logo
//   highlight / on-highlight            warm second color: small marks on dark areas (never body text on white)
//   canvas / surface / tint             page background, cards, soft brand-tinted panels
//   ink / muted / line / field-border   text, secondary text, dividers, form borders
//   navy / on-navy / navy-muted / navy-line   the dark brand surface (hero, footer); kept as
//                                       "navy" so older CSS keeps working, whatever its hue
//   shadow                              translucent shadow color

// Inter (English) and Hind Siliguri (Bangla) are self-hosted via next/font in app/[lang]/layout.jsx.
const shared = {
  'font-sans': 'var(--font-latin), var(--font-bengali), Arial, sans-serif',
  'font-display': 'Georgia, var(--font-bengali), serif',
  'font-mono': 'ui-monospace, Consolas, var(--font-bengali), monospace',
  'radius-sm': '8px',
  'radius-md': '13px',
  'radius-lg': '18px',
  'radius-pill': '999px',
};

export const themes = {
  // Belful = jasmine (বেলি ফুল): white petals, deep green leaves, a warm golden center.
  jasmine: {
    label: 'Jasmine Green',
    colors: {
      'accent': '#0f5e4f',
      'accent-hover': '#0a4a3e',
      'on-accent': '#ffffff',
      'highlight': '#d9a441',
      'on-highlight': '#1f1606',
      'canvas': '#faf9f5',
      'surface': '#ffffff',
      'tint': '#e7f1ec',
      'ink': '#14231f',
      'muted': '#4e5f5a',
      'line': '#d9e3de',
      'navy': '#0b2b25',
      'on-navy': '#ffffff',
      'navy-muted': '#b9d3ca',
      'navy-line': '#2f5249',
      'field-border': '#7a8c86',
      'shadow': '#0b2b251f',
    },
  },
  // Cooler and more "infrastructure": teal with an amber spark.
  teal: {
    label: 'Deep Teal & Amber',
    colors: {
      'accent': '#0e6e73',
      'accent-hover': '#0a565a',
      'on-accent': '#ffffff',
      'highlight': '#f0a92e',
      'on-highlight': '#1f1403',
      'canvas': '#f6f9f9',
      'surface': '#ffffff',
      'tint': '#e3f1f1',
      'ink': '#10222a',
      'muted': '#4a5d66',
      'line': '#d3e1e3',
      'navy': '#0e1f26',
      'on-navy': '#ffffff',
      'navy-muted': '#b4cbd0',
      'navy-line': '#2e4952',
      'field-border': '#77898f',
      'shadow': '#0e1f261f',
    },
  },
  // Quiet and premium: near-black graphite, green only as the accent.
  graphite: {
    label: 'Graphite & Jasmine',
    colors: {
      'accent': '#157a5b',
      'accent-hover': '#0f5e46',
      'on-accent': '#ffffff',
      'highlight': '#e2b857',
      'on-highlight': '#1f1806',
      'canvas': '#f7f7f5',
      'surface': '#ffffff',
      'tint': '#eaf4ef',
      'ink': '#17191a',
      'muted': '#55595b',
      'line': '#dedfdc',
      'navy': '#151817',
      'on-navy': '#ffffff',
      'navy-muted': '#bfc4c1',
      'navy-line': '#3a3f3d',
      'field-border': '#7d8280',
      'shadow': '#1518171f',
    },
  },
};

export const activeTheme = themes[process.env.SITE_THEME] ? process.env.SITE_THEME : 'jasmine';

export const palette = themes[activeTheme].colors;

export const themeVariables = Object.fromEntries(
  Object.entries({ ...shared, ...palette }).map(([name, value]) => ['--' + name, value]),
);
