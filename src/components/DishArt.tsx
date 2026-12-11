/**
 * Flat drawings of Gulf dishes for the bento tiles. Decorative: always aria-hidden.
 * Colours come from theme tokens so they work in light and dark.
 */
export type ArtKind = 'rice' | 'meat' | 'fish' | 'pan' | 'bowl' | 'bread' | 'sweet' | 'dessert' | 'salad' | 'fruit';

const BY_DISH: Record<string, ArtKind> = {
  shak: 'pan', foul: 'bowl', regag: 'bread', fruit: 'fruit', rice: 'rice', chick: 'rice', salad: 'salad',
  ouzi: 'meat', lamb: 'meat', hamm: 'fish', fish: 'fish', mezze: 'bowl', umm: 'dessert', harees: 'bowl',
  bread: 'bread', luq: 'sweet',
};
export const artForDish = (id: string): ArtKind => BY_DISH[id] ?? 'rice';
export const artForService = (s: string): ArtKind => (s === 'Breakfast' ? 'pan' : s === 'Dinner' ? 'meat' : 'rice');

const plate = <><ellipse cx="60" cy="70" rx="50" ry="30" fill="var(--art-plate)" /><ellipse cx="60" cy="66" rx="40" ry="22" fill="var(--art-plate2)" /></>;

function Shapes({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case 'rice':
      return <>{plate}
        <path d="M26 66c4-20 22-30 34-30s30 10 34 30c-20 8-48 8-68 0z" fill="var(--art-rice)" />
        {[[40, 54], [52, 46], [66, 44], [78, 52], [58, 56], [46, 60], [72, 60]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="3" ry="1.6" fill="var(--art-grain)" transform={`rotate(${i * 25} ${x} ${y})`} />)}
        <path d="M62 40c10-10 26-8 30 2s-6 16-16 14c-6-1-10-4-14-16z" fill="var(--art-meat)" />
        <rect x="88" y="30" width="14" height="6" rx="3" fill="var(--art-plate)" transform="rotate(-35 95 33)" />
      </>;
    case 'meat':
      return <>{plate}
        <path d="M28 66c6-14 20-20 32-20s26 6 32 20c-20 7-44 7-64 0z" fill="var(--art-rice)" />
        <path d="M38 56c0-14 12-22 24-22s22 8 22 20c0 8-10 12-24 12s-22-2-22-10z" fill="var(--art-meat)" />
        <path d="M48 46c6-4 14-4 20 0" stroke="var(--art-grain)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="34" cy="64" r="3" fill="var(--art-accent)" /><circle cx="86" cy="62" r="3" fill="var(--art-accent)" />
      </>;
    case 'fish':
      return <>{plate}
        <path d="M24 64c10-14 30-20 46-14l14-10v28l-14-8c-16 8-36 6-46-4z" fill="var(--art-rice)" />
        <path d="M84 40l14-8v36l-14-8z" fill="var(--art-meat)" />
        <circle cx="34" cy="60" r="3" fill="var(--art-ink)" />
        <path d="M46 52v18M56 50v20M66 52v16" stroke="var(--art-grain)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="30" cy="80" r="7" fill="var(--art-accent)" /><circle cx="30" cy="80" r="4" fill="var(--art-plate2)" />
      </>;
    case 'pan':
      return <>
        <rect x="88" y="62" width="30" height="8" rx="4" fill="var(--art-ink)" />
        <circle cx="56" cy="64" r="44" fill="var(--art-ink)" />
        <circle cx="56" cy="64" r="37" fill="var(--art-meat)" />
        {[[42, 52], [70, 56], [52, 80]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx="12" ry="10" fill="var(--art-plate)" /><circle cx={x} cy={y} r="5" fill="var(--art-rice)" /></g>)}
        <circle cx="74" cy="78" r="2" fill="var(--art-accent)" /><circle cx="36" cy="70" r="2" fill="var(--art-accent)" />
      </>;
    case 'bowl':
      return <>
        <ellipse cx="60" cy="50" rx="44" ry="14" fill="var(--art-rice)" />
        <path d="M16 50c2 28 22 44 44 44s42-16 44-44c-12 8-30 12-44 12s-32-4-44-12z" fill="var(--art-meat)" />
        <path d="M34 48c10-6 22 6 34-2s16 0 20 2" stroke="var(--art-grain)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <ellipse cx="60" cy="98" rx="20" ry="4" fill="var(--art-shadow)" />
      </>;
    case 'bread':
      return <>
        <ellipse cx="50" cy="66" rx="38" ry="30" fill="var(--art-rice)" />
        <ellipse cx="72" cy="56" rx="36" ry="28" fill="var(--art-grain)" />
        {[[60, 48], [80, 44], [72, 62], [88, 58], [62, 66]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="4" ry="2.4" fill="var(--art-meat)" opacity=".55" />)}
      </>;
    case 'sweet':
      return <>{plate}
        {[[44, 58], [60, 52], [76, 58], [52, 66], [68, 66], [60, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="10" fill="var(--art-rice)" stroke="var(--art-grain)" strokeWidth="2" />)}
        <path d="M34 50c10 10 20-8 30 4s18-6 24 2" stroke="var(--art-meat)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>;
    case 'dessert':
      return <>
        <rect x="14" y="40" width="92" height="50" rx="16" fill="var(--art-meat)" />
        <rect x="20" y="42" width="80" height="38" rx="12" fill="var(--art-rice)" />
        {[[36, 54], [52, 62], [70, 52], [84, 64], [44, 70], [64, 70]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="4" ry="2.6" fill="var(--art-grain)" />)}
      </>;
    case 'salad':
      return <>
        <path d="M16 54c2 26 22 40 44 40s42-14 44-40z" fill="var(--art-plate)" />
        <ellipse cx="60" cy="54" rx="44" ry="12" fill="var(--art-plate2)" />
        {[[38, 50], [52, 44], [70, 46], [84, 52]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="11" ry="6" fill="var(--art-leaf)" transform={`rotate(${i * 30 - 30} ${x} ${y})`} />)}
        <circle cx="46" cy="54" r="6" fill="var(--art-accent)" /><circle cx="74" cy="56" r="6" fill="var(--art-accent)" /><circle cx="60" cy="50" r="5" fill="var(--art-rice)" />
      </>;
    case 'fruit':
      return <>{plate}
        <circle cx="46" cy="56" r="13" fill="var(--art-accent)" /><circle cx="70" cy="54" r="14" fill="var(--art-rice)" />
        <path d="M58 66c8-4 22-2 26 8-10 4-20 2-26-8z" fill="var(--art-leaf)" />
        <circle cx="58" cy="44" r="5" fill="var(--art-meat)" /><circle cx="66" cy="40" r="5" fill="var(--art-meat)" />
      </>;
  }
}

/** A dish drawn inside a blob-shaped frame. */
export function DishArt({ kind, tone = 'sand', size }: { kind: ArtKind; tone?: 'sand' | 'white' | 'maroon'; size?: number }) {
  return (
    <span className={`blob blob-${tone}`} style={size ? { width: size, height: size } : undefined} aria-hidden="true">
      <svg viewBox="0 0 120 120"><Shapes kind={kind} /></svg>
    </span>
  );
}
