/** Hand-drawn line icons. All decorative (aria-hidden); buttons carry their own text. */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };

export const Logo = () => (
  <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
    <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <path d="M16 2 A14 14 0 0 1 29.3 20.3 L16 16Z" fill="var(--madder)" />
    <circle cx="16" cy="16" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);
export const House = () => <svg viewBox="0 0 48 48" {...P} strokeWidth={2.4}><path d="M8 40V20l16-12 16 12v20M18 40V28h12v12" /></svg>;
export const Pot = () => <svg viewBox="0 0 48 48" {...P} strokeWidth={2.4}><path d="M10 22h28v14a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4zM6 22h36M18 16c0-3 2-3 2-6M26 16c0-3 2-3 2-6" /></svg>;
export const Sun = () => <svg viewBox="0 0 24 24" {...P} width="20" height="20"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
export const Moon = () => <svg viewBox="0 0 24 24" {...P} width="20" height="20"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>;
/* small dashboard card icons (20px, decorative) */
const S = { ...P, width: 18, height: 18, strokeWidth: 2 };
export const IcChart = () => <svg viewBox="0 0 24 24" {...S}><path d="M4 19h16M6 15l4-5 3 3 5-7" /></svg>;
export const IcBin = () => <svg viewBox="0 0 24 24" {...S}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>;
export const IcPot = () => <svg viewBox="0 0 24 24" {...S}><path d="M4 10h16v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM2 10h20M9 6c0-2 1-2 1-4M14 6c0-2 1-2 1-4" /></svg>;
export const IcPerson = () => <svg viewBox="0 0 24 24" {...S}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>;
export const IcCoin = () => <svg viewBox="0 0 24 24" {...S}><circle cx="12" cy="12" r="9" /><path d="M9 10c0-1.5 1.3-2 3-2s3 .8 3 2-1.3 1.6-3 2-3 .8-3 2 1.3 2 3 2 3-.5 3-2" /></svg>;
export const IcTarget = () => <svg viewBox="0 0 24 24" {...S}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></svg>;
export const IcHeart = () => <svg viewBox="0 0 24 24" {...S}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg>;
