import type { ReactNode } from 'react';
import { setting } from '../data';
import { phoneText } from './HifzPickup';
import { digits, fill } from '../i18n/format';
import { useApp } from '../state/AppState';
import { href, type Route } from '../state/useRoute';
import { Logo, Moon, Sun } from './Icons';

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  const { t, lang, setLang, theme, toggleTheme, data, venueId, setVenueId } = useApp();
  const menu: Route[] = ['about', 'owner', 'kitchen'];
  const routes: Route[] = ['about', 'owner', 'kitchen', 'data']; // footer links include Data
  // Zad's own contact details come from settings.csv; blank ones are hidden (never made up).
  const get = (k: string) => (data ? (setting(data, k, 'all') ?? '').trim() : '');
  const phone = get('contact_phone').replace(/[^\d+]/g, ''), email = get('contact_email');
  const insta = get('contact_instagram').replace(/^@/, ''), school = get('contact_school');
  const contacts = [
    phone && { k: 'p', label: t.ftPhone, node: <a href={`tel:${phone.startsWith('+') ? phone : '+974' + phone}`} dir="ltr">{phone.length === 8 ? phoneText(lang, phone) : digits(lang, phone)}</a> },
    email && { k: 'e', label: t.ftEmail, node: <span dir="ltr" className="sel">{email}</span> },
    insta && { k: 'i', label: t.ftInsta, node: <a href={`https://instagram.com/${insta}`} target="_blank" rel="noopener noreferrer" dir="ltr">@{insta}</a> },
    school && { k: 's', label: t.ftTeam, node: <span>{school}</span> },
  ].filter(Boolean) as { k: string; label: string; node: JSX.Element }[];
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>{t.skip}</a>
      <header className="top">
        <div className="wrap bar">
          <a className="logo pillbox" href={href('about')}>
            <span className="mark"><Logo /></span>
            <span>{t.logo}</span>
          </a>
          <nav className="views pillbox" aria-label={t.navLabel}>
            {menu.map((r) => (
              <a key={r} href={href(r)} aria-current={route === r ? 'page' : undefined}>{t.nav[r]}</a>
            ))}
          </nav>
          <div className="controls pillbox">
            {data && data.venues.length > 0 && (
              <label className="venue">
                <span className="sr">{t.venueLabel}</span>
                <select value={venueId} onChange={(e) => setVenueId(e.target.value)}>
                  {data.venues.map((v) => (
                    <option key={v.id} value={v.id}>{lang === 'ar' ? v.nameAr : v.nameEn}</option>
                  ))}
                </select>
              </label>
            )}
            <button type="button" className="iconbtn" onClick={toggleTheme} aria-label={theme === 'dark' ? t.theme.toLight : t.theme.toDark} title={theme === 'dark' ? t.theme.toLight : t.theme.toDark}>
              {theme === 'dark' ? <Sun /> : <Moon />}
            </button>
            <button type="button" className="langbtn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} lang={lang === 'ar' ? 'en' : 'ar'} aria-label={t.langSwitchLabel}>
              <span className="long">{t.langSwitch}</span>
              <span className="short" aria-hidden="true">{t.langShort}</span>
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-foot">
        <div className="wrap">
          <div className="ft">
            <div className="ft-about">
              <span className="ft-logo"><span className="mark"><Logo /></span>{t.logo}</span>
              <p>{t.ftAbout}</p>
              <p className="ft-motto">{t.motto}</p>
            </div>
            <nav className="ft-col" aria-label={t.ftPages}>
              <h2>{t.ftPages}</h2>
              <ul>{routes.map((r) => <li key={r}><a href={href(r)}>{t.nav[r]}</a></li>)}</ul>
            </nav>
            <div className="ft-col">
              <h2>{t.ftContact}</h2>
              {contacts.length ? (
                <dl>
                  {contacts.map((c) => <div key={c.k}><dt>{c.label}</dt><dd>{c.node}</dd></div>)}
                </dl>
              ) : <p>{t.ftNoContact}</p>}
            </div>
          </div>
          <div className="ft-bottom">
            <span>{fill(t.ftCopy, { y: digits(lang, '2026') })}</span>
            <span>{t.foot}</span>
          </div>
        </div>
      </footer>
    </>
  );
}

/** Small "sample data" note required on Owner and Kitchen pages. */
export function DemoFlag() {
  const { t, data } = useApp();
  const n = data?.warnings.length ?? 0;
  return (
    <p className="demo-flag">
      {t.demo}
      {n > 0 && <> · <a href={href('data')}>{t.dataWarn.replace('{n}', String(n))}</a></>}
    </p>
  );
}
