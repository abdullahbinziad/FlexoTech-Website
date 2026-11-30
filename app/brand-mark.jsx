import { petal, petalAngles } from '@/lib/logo';

export default function BrandMark() {
  return <svg className="brand-mark" viewBox="0 0 42 42" aria-hidden="true">
    {petalAngles.map((angle) => <path key={angle} d={petal} transform={`rotate(${angle} 21 21)`} />)}
    <circle cx="21" cy="21" r="3.4" />
  </svg>;
}
