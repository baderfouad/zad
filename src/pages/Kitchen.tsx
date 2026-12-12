import { LineChart } from '../components/charts';
import { DemoFlag } from '../components/Layout';
import { PerfDashboard } from '../components/PerfDashboard';
import { FEATURES, type VenueView } from '../forecast';
import { fill, fmtDate, weekdayName } from '../i18n/format';
import { useApp } from '../state/AppState';
import { useVenueView } from '../state/useVenueView';

export function Kitchen() {
  const { t, lang, data } = useApp();
  const v = useVenueView();
  if (!v || !data) return <div className="wrap state">{t.noData}</div>;
  const vname = lang === 'ar' ? v.venue.nameAr : v.venue.nameEn;

  return (
    <div className="wrap kitchen">
      <div className="k-head">
        <div>
          <h1>{fill(t.kTitle, { v: vname })}</h1>
          <p className="for">{fill(t.kFor, { d: fmtDate(lang, v.target, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) })}</p>
          <DemoFlag />
        </div>
      </div>

      <div className="bi">
        <PerfDashboard v={v} />
        <div className="pf-title span4" id="predict">
          <h2>{t.kTabs.predict}</h2>
        </div>
        <WhyPanel v={v} />
        <MlPanel v={v} />
      </div>
    </div>
  );
}

function WhyPanel({ v }: { v: VenueView }) {
  const { t, n, signed, lang } = useApp();
  const s = v.steps;
  const steps = [
    { k: 'weekday', label: fill(t.why.weekday, { d: v.isWeekend ? fill(t.whyWeekend, { d: weekdayName(lang, v.target) }) : weekdayName(lang, v.target) }), d: s.weekday },
    { k: 'occasion', label: `${t.why.occasion} · ${v.occFromCalendar && v.calEvent ? (lang === 'ar' ? v.calEvent.nameAr : v.calEvent.nameEn) : t.occ[v.occ.id] ?? v.occ.id}`, d: s.occasion },
    { k: 'weather', label: `${t.why.weather} · ${v.temp === null ? '—' : n(v.temp) + t.celsius}`, d: s.weather },
    { k: 'trend', label: `${t.why.trend} ×${n(v.venue.trend, 2)}`, d: s.trend },
  ];
  // running totals for the waterfall
  let run = s.typical;
  const segs = steps.map((st) => { const from = run; run += st.d; return { ...st, from, to: run }; });
  const vals = [s.typical, ...segs.map((x) => x.to)];
  const lo = Math.floor(Math.min(...vals) * 0.85 / 10) * 10, hi = Math.ceil(Math.max(...vals) * 1.03 / 10) * 10;
  const pos = (x: number) => ((x - lo) / (hi - lo)) * 100;
  const bar = (a: number, b: number, cls: string) => (
    <div className="track"><div className={'wseg ' + cls} style={{ insetInlineStart: `${pos(Math.min(a, b))}%`, width: `${Math.max(pos(Math.max(a, b)) - pos(Math.min(a, b)), 0.8)}%` }} /></div>
  );
  return (
    <section className="tl span2" aria-labelledby="why-h">
      <h2 id="why-h">{t.whyH}</h2>
      <p className="sub">{t.whyS}</p>
      <div className="wf">
        <div className="r"><span className="lbl">{t.why.typical}</span>{bar(lo, s.typical, 'base')}<span className="val num">{n(s.typical)}</span></div>
        {segs.map((x) => (
          <div className="r" key={x.k}>
            <span className="lbl">{x.label}</span>
            {bar(x.from, x.to, x.d >= 0 ? 'up' : 'down')}
            <span className="val num">{signed(x.d)}</span>
          </div>
        ))}
        <div className="r total"><span className="lbl">{t.why.total}</span>{bar(lo, s.expected, 'tot')}<span className="val num">{n(s.expected)}</span></div>
      </div>
      <p className="foot">{fill(t.whyNote, { n: n(s.daysUsed), m: n(s.sameWeekdayDays), t: '×' + n(v.venue.trend, 2) })} · {t.guests}</p>
    </section>
  );
}

function MlPanel({ v }: { v: VenueView }) {
  const { t, n, pct, signed, lang } = useApp();
  const bt = v.test, m = v.model;
  if (!bt || !m) {
    return (
      <section className="tl span2" aria-labelledby="ml-h"><h2 id="ml-h">{t.mlH}</h2><p>{t.mlTooLittle}</p></section>
    );
  }
  const accM = 1 - bt.modelMape, accB = 1 - bt.baselineMape;
  const winner = Math.abs(accM - accB) < 0.005 ? 'tie' : accM > accB ? 'model' : 'simple';
  const nf = FEATURES.length - 1;
  const ref = ['2026-11-09', '2026-11-10', '2026-11-11', '2026-11-12', '2026-11-13', '2026-11-14']; // Mon…Sat, only for day names
  const c = m.coef;
  return (
    <section className="tl span2" aria-labelledby="ml-h">
      <h2 id="ml-h">{t.mlH}</h2>
      <p className="sub">{fill(t.mlS, { n: n(bt.testRows) })}</p>
      <div className="ml">
        <div className={'m' + (winner === 'simple' ? ' win' : '')}>
          <h3>{t.mlSimple}</h3>
          <p className="d">{t.mlSimpleP}</p>
          <p className="acc num">{pct(accB, 1)}<small>{t.mlAcc}</small></p>
          <p className="tm">{t.mlTomorrow}: <b className="num">{n(v.steps.expected)} {t.guests}</b></p>
        </div>
        <div className={'m' + (winner === 'model' ? ' win' : '')}>
          <h3>{t.mlModel}</h3>
          <p className="d">{fill(t.mlModelP, { f: n(nf) })}</p>
          <p className="acc num">{pct(accM, 1)}<small>{t.mlAcc}</small></p>
          <p className="tm">{t.mlTomorrow}: <b className="num">{n(v.modelTomorrow ?? 0)} {t.guests}</b></p>
        </div>
      </div>
      <p className="ml-verdict">
        {winner === 'model' ? t.mlWinModel : winner === 'simple' ? fill(t.mlWinSimple, { n: n(bt.trainRows), f: n(nf) }) : t.mlTie}
      </p>
      <div className="legend">
        <span><i style={{ background: 'var(--ink)' }} />{t.actual}</span>
        <span><i style={{ background: 'var(--saffron)' }} />{t.mlSimple}</span>
        <span><i style={{ background: 'var(--indigo)' }} />{t.mlModel}</span>
      </div>
      <LineChart height={140} dates={bt.dates} label={t.mlChart} series={[
        { name: 'a', values: bt.actual, color: 'var(--ink)', dots: true },
        { name: 'b', values: bt.baseline, color: 'var(--saffron)', dash: true, dots: true },
        { name: 'm', values: bt.model, color: 'var(--indigo)', dash: true, dots: true },
      ]} />
      <details>
        <summary>{t.mlFeatures}</summary>
        <table className="coef">
          <tbody>
            {ref.map((d, i) => (
              <tr key={d}><td>{t.mlFeat.weekday}: {weekdayName(lang, d)}</td><td className="n num">{signed(c[i + 1], 1)} {t.guests}</td></tr>
            ))}
            <tr><td>{t.mlFeat.days}</td><td className="n num">{signed(c[7], 2)} {t.guests}</td></tr>
            <tr><td>{t.mlFeat.occ}</td><td className="n">{Math.abs(c[8]) < 1e-6 ? t.mlNoOcc : `${signed(c[8], 1)} ${t.guests}`}</td></tr>
            <tr><td>{t.mlFeat.lag}</td><td className="n num">×{n(c[9], 2)}</td></tr>
          </tbody>
        </table>
        <p className="foot">{fill(t.mlRidge, { r: n(m.ridge, 3) })}</p>
      </details>
    </section>
  );
}

