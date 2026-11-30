import { palette } from '../../lib/theme';

export const dynamic = 'force-static';

export function GET() {
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 42">
  <circle cx="21" cy="21" r="21" fill="${palette.accent}"/>
  <path d="M13 29l6-16h13m-16 8h11M8 26l6-16m14 23 6-16" fill="none" stroke="${palette['on-accent']}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
}
