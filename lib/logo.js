// Belful logo mark: a five-petal jasmine (বেলি ফুল) with a golden center.
export const petal = 'M21 18.6c-3.4-3.6-4.6-9-.1-14.6 4.6 5.6 3.4 11 .1 14.6z';
export const petalAngles = [0, 72, 144, 216, 288];

export function logoSvg({ background, petals, center }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 42">
  <rect width="42" height="42" rx="11" fill="${background}"/>
  <g transform="translate(4.2 4.6) scale(.8)" fill="none" stroke="${petals}" stroke-width="2.6" stroke-linejoin="round">
    ${petalAngles.map((angle) => `<path d="${petal}" transform="rotate(${angle} 21 21)"/>`).join('\n    ')}
  </g>
  <circle cx="21" cy="21.4" r="3" fill="${center}"/>
</svg>`;
}
