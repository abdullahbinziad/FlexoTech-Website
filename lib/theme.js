// Edit these colors to rebrand the site, including its favicon and browser chrome.
export const palette = {
  'accent': '#2548df',
  'accent-hover': '#1935af',
  'on-accent': '#ffffff',
  'canvas': '#f7f8fc',
  'surface': '#ffffff',
  'tint': '#e9eeff',
  'ink': '#141d3a',
  'muted': '#505b77',
  'line': '#d2d9eb',
  'navy': '#101a3d',
  'on-navy': '#ffffff',
  'navy-muted': '#bfc9e8',
  'navy-line': '#3e4a71',
  'field-border': '#7b87a3',
  'shadow': '#1423531f',
};

export const themeVariables = Object.fromEntries(
  Object.entries(palette).map(([name, value]) => ['--' + name, value]),
);
