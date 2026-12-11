import type { ReactNode } from 'react';
import { WasteChart } from './charts';
import { IcBin, IcChart, IcCoin, IcHeart, IcPerson, IcPot, IcTarget } from './Icons';
import { perfSummary } from '../data/derive';
import { numSetting } from '../data';
import type { VenueView } from '../forecast';
import { fill } from '../i18n/format';
import { useApp } from '../state/AppState';

/** Card shell in the style of the reference dashboard: icon + title row, then content. */
function Card({ icon, title, meta, className = '', children }: { icon: ReactNode; title: string; meta?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={'tl pf-card ' + className}>
      <header className="pf-head">
        <span className="pf-ic">{icon}</span>
        <h2>{title}</h2>
        {meta && <span className="pf-meta">{meta}</span>}
      </header>
      {children}
    </section>
  );
}

/** Green badge for a drop, red for a rise (a rise in waste is bad). */
function Change({ rel }: { rel: number }) {
  const { signedPct, t } = useApp();
  const down = rel < 0;
  return <span className={'pf-badge ' + (down ? 'good' : 'bad')} title={down ? t.pfLess : t.pfMore}>{signedPct(rel * 100)}</span>;
}

/** Tiny two-tone line: red before Zad, green with Zad. Time runs left to right. */
function Spark({ values, split }: { values: number[]; split: number }) {
  const max = Math.max(...values), min = Math.min(...values);
  const x = (i: number) => (i / (values.length - 1)) * 100;
  const y = (v: number) => 36 - ((v - min) / (max - min || 1)) * 32;
  const pts = (a: number, b: number) => values.slice(a, b).map((v, i) => `${x(a + i)},${y(v)}`).join(' ');
  return (
    <svg className="pf-spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={pts(0, split + 1)} fill="none" stroke="var(--madder)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <polyline points={pts(split, values.length)} fill="none" stroke="var(--palm)" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
      <polygon points={`${x(split)},40 ${pts(split, values.length)} 100,40`} fill="var(--palm)" opacity=".12" />
    </svg>
  );
}

function Stat({ icon, title, value, unit, was, rel, series, split }: { icon: ReactNode; title: string; value: string; unit?: string; was: string; rel: number; series: number[]; split: number }) {
  const { t } = useApp();
  return (
    <Card icon={icon} title={title}>
      <p className="pf-big num">{value}{unit && <small>{unit}</small>}<Change rel={rel} /></p>
      <p className="pf-cap">{fill(t.pfWas, { v: was })}</p>
      <Spark values={series} split={split} />
    </Card>
  );
}

export function PerfDashboard({ v }: { v: VenueView }) {
  const { t, n, pct, data } = useApp();
  const donatedShare = data ? numSetting(data, 'donated_share', v.venue.id, 0) / 100 : 0;
  const p = perfSummary(v.history, v.dishes, donatedShare);
  if (!p.before.days || !p.with.days) return null;
  const split = p.daily.findIndex((d) => !d.before);
  const s = Math.max(0, split);
  const maxQar = Math.max(...p.daily.map((d) => d.wasteQar), 1);
  const errMax = Math.max(...p.daily.map((d) => Math.abs(d.errPct ?? 0)), 0.05);

  return (
    <>
      <div className="pf-title span4">
        <h2>{t.pfH}</h2>
        <p className="sub">{fill(t.pfS, { a: n(p.before.days), b: n(p.with.days) })}</p>
      </div>

      <Card icon={<IcChart />} title={t.pfHero} meta={t.pfHeroS} className="span4 pf-hero">
        <div className="pf-hero-grid">
          <div className="pf-hero-chart">
            <div className="legend">
              <span><i style={{ background: 'var(--madder)' }} />{t.before}</span>
              <span><i style={{ background: 'var(--palm)' }} />{t.after}</span>
            </div>
            <WasteChart days={p.daily.map((d) => ({ date: d.date, value: d.wasteKg, before: d.before }))}
              label={fill(t.wasteChartLabel, { a: n(p.before.wasteKg), b: n(p.with.wasteKg) })} zadLabel={t.zadOn} />
          </div>
          <div className="pf-hero-side">
            <div><span>{t.pfRate}</span><b className="num">{pct(p.before.rate)} {t.arrow} {pct(p.with.rate)}</b><Change rel={p.change.rate} /></div>
            <div><span>{t.pfWasteDay}</span><b className="num">{n(p.before.wasteKg)} {t.arrow} {n(p.with.wasteKg)} {t.kg}</b><Change rel={p.change.wasteKg} /></div>
            <div><span>{t.pfCookDay}</span><b className="num">{n(p.before.preparedKg)} {t.arrow} {n(p.with.preparedKg)} {t.kg}</b><Change rel={p.change.preparedKg} /></div>
          </div>
        </div>
      </Card>

      <div className="pf-stats">
        <Stat icon={<IcChart />} title={t.pfRate} value={pct(p.with.rate)} was={pct(p.before.rate)} rel={p.change.rate}
        series={p.daily.map((d) => d.wasteKg / d.preparedKg)} split={s} />
        <Stat icon={<IcBin />} title={t.pfWasteDay} value={n(p.with.wasteKg)} unit={t.kg} was={`${n(p.before.wasteKg)} ${t.kg}`} rel={p.change.wasteKg}
        series={p.daily.map((d) => d.wasteKg)} split={s} />
        <Stat icon={<IcPot />} title={t.pfCookDay} value={n(p.with.preparedKg)} unit={t.kg} was={`${n(p.before.preparedKg)} ${t.kg}`} rel={p.change.preparedKg}
        series={p.daily.map((d) => d.preparedKg)} split={s} />
        <Stat icon={<IcPerson />} title={t.pfPerGuest} value={n(p.with.perGuestKg, 2)} unit={t.kg} was={`${n(p.before.perGuestKg, 2)} ${t.kg}`} rel={p.change.perGuestKg}
        series={p.daily.map((d, i) => d.preparedKg / (v.history.slice(-28)[i]?.guestsActual || 1))} split={s} />

      </div>

      <Card icon={<IcCoin />} title={t.pfMoneyH} meta={t.pfMoneyS} className="span2">
        <div className="pf-money">
          <div><span>{t.before}</span><b className="num bad">{n(p.before.wasteQar)}<small>{t.qar}</small></b></div>
          <div><span>{t.after}</span><b className="num good">{n(p.with.wasteQar)}<small>{t.qar}</small></b><Change rel={p.change.wasteQar} /></div>
          <div className="tot"><span>{t.pfSavedTotal}</span><b className="num">{n(p.savedQar)}<small>{t.qar}</small></b></div>
        </div>
        <div className="pf-bars" dir="ltr" role="img" aria-label={t.pfMoneyS}>
          {p.daily.map((d) => <i key={d.date} className={d.before ? 'b' : 'a'} style={{ height: `${(d.wasteQar / maxQar) * 100}%` }} />)}
        </div>
      </Card>

      <Card icon={<IcTarget />} title={t.pfAccH}>
        <p className="pf-big num good"><span className="p">(</span>{pct(p.accuracy)}<span className="p">)</span></p>
        <p className="pf-cap">{fill(t.pfWithin, { n: n(p.within5), m: n(p.forecastDays) })}</p>
        <div className="pf-err" dir="ltr" role="img" aria-label={t.pfErrLabel}>
          {p.daily.filter((d) => d.errPct !== null).map((d) => (
            <i key={d.date} className={Math.abs(d.errPct!) <= 0.05 ? 'ok' : 'off'} style={{ height: `${Math.max(8, (Math.abs(d.errPct!) / errMax) * 100)}%` }} />
          ))}
        </div>
        <p className="pf-cap">{t.pfAccS}</p>
      </Card>

      <Card icon={<IcHeart />} title={t.pfDonH}>
        <p className="pf-big num good">{n(p.donatedKg)}<small>{t.kg}</small></p>
        <p className="pf-cap">{t.pfDonated} · {fill(t.pfMeals, { n: n(p.donatedMeals) })}</p>
        <div className="pf-split" aria-hidden="true">
          <i className="don" style={{ flex: p.donatedKg }} /><i className="thr" style={{ flex: p.thrownKg }} />
        </div>
        <p className="pf-cap">{t.pfThrown}: {n(p.thrownKg)} {t.kg} · {fill(t.pfDonS, { n: n(p.with.days) })}</p>
      </Card>
    </>
  );
}
