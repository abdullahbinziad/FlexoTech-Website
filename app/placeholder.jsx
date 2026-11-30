import { getDictionary } from '@/lib/dictionary';

// Marks text that still has to be replaced with Belful's real details.
export default function Placeholder({ lang, children, block }) {
  const label = getDictionary(lang).placeholder;
  const Tag = block ? 'p' : 'span';
  return <Tag className={block ? 'placeholder placeholder-block' : 'placeholder'} title={label}>
    <span className="placeholder-tag">{label}</span> {children}
  </Tag>;
}
