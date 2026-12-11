import { DishArt, artForDish } from '../components/DishArt';
import { Hand } from '../components/Hand';
import { setting } from '../data';
import { fill } from '../i18n/format';
import { useApp } from '../state/AppState';
import { href } from '../state/useRoute';
import { useVenueView } from '../state/useVenueView';

export function About() {
  const { t, n, pct, lang, data } = useApp();
  const v = useVenueView();
  const hifzUrl = data && v ? setting(data, 'hifz_url', v.venue.id) : undefined;
  const name = (p: { dish: { nameAr: string; nameEn: string } }) => (lang === 'ar' ? p.dish.nameAr : p.dish.nameEn);
  const top = v ? [...v.plan].sort((a, b) => b.fcKg - a.fcKg) : [];
  const diff = v ? v.usualKg - v.totalKg : 0;
  const hasSavings = !!v && v.savings.daysWithZad > 0 && v.savings.daysBefore > 0;

  return (
    <div className="wrap about">
      <div className="bento">
        <section className="tile-x t-sand ab-hero pop" aria-labelledby="hero-h">
          <h1 id="hero-h">{t.hTitle}</h1>
          {v && Math.abs(diff) >= 0.5 && (
            <span className="sticker maroon" aria-hidden="true">
              {fill(diff > 0 ? t.stickerLess : t.stickerMore, { kg: n(Math.abs(diff)) })}
              <small>{t.stickerSub}</small>
            </span>
          )}
          <p className="lead">{t.hLead}</p>
          <div className="btns">
            <a className="btn maroon" href={href('owner')}>{t.doorOwnerH}</a>
            <a className="btn white" href={href('kitchen')}>{t.doorKitchenH}</a>
          </div>
          <Hand text={t.handStart} />
        </section>

        {top[0] && (
          <section className="tile-x t-white ab-dish pop" style={{ animationDelay: '.05s' }} aria-labelledby="dish-h">
            <p className="hint" id="dish-h">{t.abDishH}</p>
            <h2 className="disp">{name(top[0])}</h2>
            <DishArt kind={artForDish(top[0].dish.id)} />
            <p><span className="kg num">{n(top[0].fcKg, 1)}</span> {t.kg}</p>
          </section>
        )}

        {hasSavings && (
          <section className="tile-x t-maroon ab-stat pop" style={{ animationDelay: '.1s' }}>
            <p className="bracket num"><span className="p">(</span>{pct(v!.savings.rateWith)}<span className="p">)</span></p>
            <p>{fill(t.abStat, { p: pct(v!.savings.rateBefore) })}</p>
            <small>{t.demo}</small>
          </section>
        )}

        {v && (
          <section className="tile-x t-white ab-prep pop" style={{ animationDelay: '.15s' }} aria-labelledby="prep-h">
            <h2 className="disp" id="prep-h">{t.tkHead}</h2>
            <p className="hint">{fill(t.tkGuests, { n: n(v.guests) })} · {fill(t.abPrepTotal, { kg: n(v.totalKg) })}</p>
            <ul>
              {top.slice(0, 4).map((p) => (
                <li key={p.dish.id}>
                  <DishArt kind={artForDish(p.dish.id)} tone="sand" />
                  <span>{name(p)}</span>
                  <b className="num">{n(p.fcKg)} {t.kg}</b>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="tile-x t-sand ab-hifz pop" style={{ animationDelay: '.2s' }} aria-labelledby="hifz-h">
          <h2 className="disp" id="hifz-h">{t.hifzH}</h2>
          <p>{t.hifzLine}</p>
          {hifzUrl && <a href={hifzUrl} target="_blank" rel="noopener noreferrer">{t.hifzLink}</a>}
          <a className="btn ink" href={href('owner')}><span>{t.handDonate}</span></a>
        </section>
      </div>

      <div className="bento ab-row2">
        <section className="tile-x t-white"><h2 className="disp">{t.problemH}</h2><p>{t.problemP}</p></section>
        <section className="tile-x t-maroon ab-sol"><h2 className="disp">{t.solutionH}</h2><p>{t.solutionP}</p></section>
      </div>

      <div className="bento ab-steps" aria-label={t.howH}>
        {t.steps.map((s, i) => (
          <section key={i} className={'tile-x ' + (i === 1 ? 't-sand' : 't-white')}>
            <span className="n num" aria-hidden="true">{n(i + 1)}</span>
            <h2 className="disp" style={{ fontSize: '1.35rem' }}>{s.h}</h2>
            <p className={i === 1 ? '' : 'hint'}>{s.p}</p>
          </section>
        ))}
      </div>

      <div className="bento ab-one">
        <section className="tile-x t-white"><h2 className="disp">{t.visionH}</h2><p className="hint">{t.visionLine}</p></section>
      </div>
    </div>
  );
}
