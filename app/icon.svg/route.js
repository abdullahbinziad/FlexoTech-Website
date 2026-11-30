import { palette } from '@/lib/theme';
import { logoSvg } from '@/lib/logo';

export const dynamic = 'force-static';

export function GET() {
  return new Response(
    logoSvg({ background: palette.accent, petals: palette['on-accent'], center: palette.highlight }),
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
}
