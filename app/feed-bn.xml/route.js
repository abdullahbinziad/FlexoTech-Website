import { feed } from '@/lib/feed';

export const dynamic = 'force-static';

export function GET() {
  return feed('bn', '/feed-bn.xml');
}
