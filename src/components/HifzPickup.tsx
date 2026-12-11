import { useState } from 'react';
import { leftoverTotals } from '../data/derive';
import { setting } from '../data';
import { digits, fill, fmtDate, fmtTime, type Lang } from '../i18n/format';
import { useApp } from '../state/AppState';

/** "44355555" → "4435 5555"; in Arabic, Arabic-Indic digits kept left-to-right so the two groups don't swap. */
export function phoneText(lang: Lang, p: string) {
  const parts = p.length === 8 ? [p.slice(0, 4), p.slice(4)] : [p];
  return lang === 'ar' ? '⁦' + parts.map((x) => digits(lang, x)).join('‎ ‎') + '⁩' : parts.join(' ');
}

/**
 * A real pickup request to Hifz Al Naama: the centre sends a vehicle, so the owner needs the right number,
 * a ready-made message with tonight's leftovers, and the centre's official details.
 * Calling and emailing are real links; Zad itself never sends anything.
 */
export function HifzPickup() {
  const { t, n, lang, data, venueId, log } = useApp();
  const [msg, setMsg] = useState<string | null>(null);
  if (!data) return null;
  const centre = data.hifz[0];
  const venue = data.venues.find((v) => v.id === venueId);
  if (!centre || !venue) return <p className="note">{t.noData}</p>;

  const dishes = data.dishes.filter((d) => d.venueId === venue.id);
  const safe = log.filter((e) => e.heldSafely && e.leftKg > 0);
  const tot = leftoverTotals(log);
  const pickupRaw = setting(data, 'pickup_by', venue.id) || '22:30';
  const pickup = fmtTime(lang, pickupRaw);
  const vName = lang === 'ar' ? venue.nameAr : venue.nameEn;
  const vAddr = (lang === 'ar' ? venue.addressAr : venue.addressEn) || vName;
  const dishName = (id: string) => { const d = dishes.find((x) => x.id === id); return d ? (lang === 'ar' ? d.nameAr : d.nameEn) : id; };
  const sep = lang === 'ar' ? '، ' : ', ';
  const message = fill(t.pkMsg, {
    v: vName, a: vAddr, kg: n(tot.safe, 1), m: n(tot.meals),
    d: safe.map((e) => `${dishName(e.dishId)} ${n(e.leftKg, 1)} ${t.kg}`).join(sep), t: pickup,
  });
  const cName = lang === 'ar' ? centre.nameAr : centre.nameEn;
  const cAddr = lang === 'ar' ? centre.addressAr : centre.addressEn;
  const national = centre.zone && centre.street && centre.building
    ? fill(t.pkNational, { z: digits(lang, centre.zone), s: digits(lang, centre.street), b: digits(lang, centre.building) }) : '';
  const mailto = centre.email
    ? `mailto:${centre.email}?subject=${encodeURIComponent(fill(t.pkSubject, { v: vName }))}&body=${encodeURIComponent(message)}` : '';
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(centre.mapsQuery)}`;

  const copy = async (text: string, ok: string) => {
    try { await navigator.clipboard.writeText(text); setMsg(ok); } catch { setMsg(t.pkCopyFail); }
  };

  return (
    <div className="pk">
      {tot.safe > 0 ? (
        <div className="pk-stats">
          <div><b className="num">{n(tot.safe, 1)}</b><span>{t.kg} · {t.pkSafe}</span></div>
          <div><b className="num">{n(tot.meals)}</b><span>{t.pkMealsL}</span></div>
          <div><b className="num">{n(safe.length)}</b><span>{t.pkDishes}</span></div>
          <div><b className="num">{pickup}</b><span>{t.pkBy}</span></div>
        </div>
      ) : <p className="hint">{t.pkNone}</p>}

      <div className="pk-actions">
        <a className="btn palm pk-call" href={`tel:+974${centre.hotline}`}>{fill(t.pkCall, { p: phoneText(lang, centre.hotline) })}</a>
        {mailto && tot.safe > 0 && <a className="btn ghost" href={mailto}>{t.pkEmail}</a>}
        {tot.safe > 0 && <button type="button" className="btn ghost" onClick={() => copy(message, t.pkCopied)}>{t.pkCopy}</button>}
      </div>
      <p className="note" aria-live="polite">{msg}</p>

      <div className="pk-grid">
        {tot.safe > 0 && (
          <section className="pk-box" aria-labelledby="pk-msg">
            <h3 id="pk-msg">{t.pkMsgH}</h3>
            <p className="note">{t.pkMsgS}</p>
            <pre className="brief-text">{message}</pre>
          </section>
        )}

        <section className="pk-box" aria-labelledby="pk-centre">
          <h3 id="pk-centre">{t.pkCentreH}</h3>
          <dl className="pk-dl">
            <div><dt>{t.pkAddr}</dt><dd>{cName}<br />{cAddr}{national && <><br /><small>{national}</small></>}</dd></div>
            <div><dt>{t.pkHotline}</dt><dd><a href={`tel:+974${centre.hotline}`} className="num">{phoneText(lang, centre.hotline)}</a></dd></div>
            {centre.phone && <div><dt>{t.pkOffice}</dt><dd><a href={`tel:+974${centre.phone}`} className="num">{phoneText(lang, centre.phone)}</a></dd></div>}
            {centre.email && <div><dt>{t.pkEmailL}</dt><dd><span className="sel" dir="ltr">{centre.email}</span></dd></div>}
            {centre.xHandle && <div><dt>{t.pkX}</dt><dd><a href={`https://x.com/${centre.xHandle}`} target="_blank" rel="noopener noreferrer" dir="ltr">@{centre.xHandle}</a></dd></div>}
          </dl>
          <div className="pk-actions">
            <a className="btn ghost" href={maps} target="_blank" rel="noopener noreferrer">{t.pkMaps}</a>
            <button type="button" className="btn ghost" onClick={() => copy(`${cName}، ${cAddr}${national ? ` (${national})` : ''}`, t.pkAddrCopied)}>{t.pkCopyAddr}</button>
          </div>
          <p className="note">
            {centre.checked ? fill(t.pkSource, { d: fmtDate(lang, centre.checked, { day: 'numeric', month: 'long', year: 'numeric' }) }) : null}
            {centre.source && <> <a href={centre.source} target="_blank" rel="noopener noreferrer">{t.pkSourceLink}</a></>}
          </p>
        </section>

        <section className="pk-box" aria-labelledby="pk-check">
          <h3 id="pk-check">{t.pkCheckH}</h3>
          <ul className="pk-check">
            {t.pkCheck.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
