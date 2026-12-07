// AdTube wordmark: a restrained play mark and sans-serif type. An independent concept, not an official YouTube or Google product.
export const Mark = ({ size = 22 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0033" /><path d="M10 9 L16 12 L10 15Z" fill="#fff" /></svg>;
export default function AdTube({ size = 20, tag = false }: { size?: number; tag?: boolean }) {
  return <span className="adt-word" style={{ fontSize: size }}><Mark size={size * 1.15} /><span>Ad<b>Tube</b></span>{tag && <i>concept</i>}</span>;
}
