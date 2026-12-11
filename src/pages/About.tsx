import { setting } from '../data';
import { fill } from '../i18n/format';
import { useApp } from '../state/AppState';
import { href } from '../state/useRoute';
import { useVenueView } from '../state/useVenueView';

export function About() {
  const { t, n, pct, lang, data } = useApp();
  const v = useVenueView();
  const hifzUrl = data && v ? setting(data, 'hifz_url', v.venue.id) : undefined;
  const top = v ? [...v.plan].sort((a, b) => b.fcKg - a.fcKg).slice(0, 4) : [];
  const hasSavings = !!v && v.savings.daysWithZad > 0 && v.savings.daysBefore > 0;

  return (
    <div className="wrap about">
      <div className="bento">
        <section className="tile-x t-white ab-hero pop" aria-labelledby="hero-h">
          <h1 id="hero-h">{t.hTitle}</h1>
          <p className="lead">{t.hLead}</p>
          <div className="btns">
            <a className="btn maroon" href={href('owner')}>{t.doorOwnerH}</a>
            <a className="btn ghost" href={href('kitchen')}>{t.doorKitchenH}</a>
          </div>
        </section>

        {hasSavings && (
          <section className="tile-x t-maroon ab-stat pop" style={{ animationDelay: '.05s' }}>
            <p className="bracket num"><span className="p">(</span>{pct(v!.savings.rateWith)}<span className="p">)</span></p>
            <p>{fill(t.abStat, { p: pct(v!.savings.rateBefore) })}</p>
            <small>{t.demo}</small>
          </section>
        )}

        {v && (
          <section className="tile-x t-white ab-prep pop" style={{ animationDelay: '.1s' }} aria-labelledby="prep-h">
            <h2 className="disp" id="prep-h">{t.tkHead}</h2>
            <p className="hint">{fill(t.tkGuests, { n: n(v.guests) })}</p>
            <ul>
              {top.map((p) => (
                <li key={p.dish.id}>
                  <span>{lang === 'ar' ? p.dish.nameAr : p.dish.nameEn}</span>
                  <b className="num">{n(p.fcKg, 1)} {t.kg}</b>
                </li>
              ))}
              <li className="total"><span>{t.tkTotal}</span><b className="num">{n(v.totalKg)} {t.kg}</b></li>
            </ul>
          </section>
        )}

        <section className="tile-x t-white ab-hifz pop" style={{ animationDelay: '.15s' }} aria-labelledby="hifz-h">
          <h2 className="disp" id="hifz-h">{t.hifzH}</h2>
          <p className="hint">{t.hifzLine}</p>
          {hifzUrl && <a href={hifzUrl} target="_blank" rel="noopener noreferrer">{t.hifzLink}</a>}
        </section>
      </div>
    </div>
  );
}
