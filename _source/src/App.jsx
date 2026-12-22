import {useEffect, useMemo, useRef, useState} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';
import {Button} from '@astryxdesign/core/Button';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import Ball from './Ball.jsx';
import {copy, MAIL} from './i18n.js';
import {pages} from './pages.js';

// The address decides the language: /it/... is Italian, everything else English.
const IT = /^\/it(\/|$)/.test(location.pathname);
const pre = IT ? '/it' : '';
if (!IT && new URLSearchParams(location.search).get('lang') === 'it') location.replace('/it' + location.pathname + location.hash); // old ?lang=it links

const FlagIT = () => (
  <svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#f1f2f1"/><rect x="2" width="1" height="2" fill="#ce2b37"/></svg>
);
const FlagUS = () => (
  <svg viewBox="0 0 19 10" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
    <rect width="19" height="10" fill="#b22234"/>
    {[1, 3, 5, 7, 9, 11].map((y) => <rect key={y} y={y * 10 / 13} width="19" height={10 / 13} fill="#fff"/>)}
    <rect width="7.6" height={7 * 10 / 13} fill="#3c3b6e"/>
    {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => <circle key={`${r}${c}`} cx={0.76 + c * 1.52} cy={0.65 + r * 1.3} r=".32" fill="#fff"/>))}
  </svg>
);

function LangSwitch({lang, t}) {
  // each language lives at its own address, so the flags go to the same page in the other language
  const go = (to) => { if (to !== lang) location.assign((to === 'it' ? '/it' : '') + (path || '') + '/' + location.hash); };
  return (
    <div className="langs" role="group" aria-label={t.langLabel}>
      <button type="button" className="flag" aria-pressed={lang === 'it'} lang="it" aria-label="Italiano" title="Italiano" onClick={() => go('it')}><FlagIT /></button>
      <button type="button" className="flag" aria-pressed={lang === 'en'} lang="en" aria-label="English" title="English" onClick={() => go('en')}><FlagUS /></button>
    </div>
  );
}

// Faint field of code characters behind the hero, generated once.
function Glyphs() {
  const rows = useMemo(() => {
    const set = '01ELX{}[]<>/=+;:#';
    return Array.from({length: 34}, () => Array.from({length: 120}, () => (Math.random() < .55 ? ' ' : set[Math.floor(Math.random() * set.length)])).join(''));
  }, []);
  return <div className="glyphs" aria-hidden="true">{rows.map((r, i) => <div key={i}>{r}</div>)}</div>;
}

function useReveal(lang) {
  useEffect(() => {
    const els = [...document.querySelectorAll('.r:not(.v)')];
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('v')); return; }
    const o = new IntersectionObserver((v) => v.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('v'); o.unobserve(e.target); } }), {threshold: .1});
    els.forEach((e) => o.observe(e));
    return () => o.disconnect();
  }, [lang]);
}

function Nav({lang, t}) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 24);
    on(); addEventListener('scroll', on, {passive: true});
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <header className={'nav' + (solid ? ' solid' : '') + (open ? ' open' : '')}>
      <div className="nav-in">
        <a className="brand" href={pre + '/'} aria-label={t.home}><img src="/logo-bianco.png" alt="ELX Entertainment" width="834" height="262" /></a>
        <nav className="nav-links" id="nav-links" aria-label="Main">{t.nav.map(([h, l], i) => <a key={h} href={pre + h} aria-current={i === page ? 'page' : undefined}>{l}</a>)}</nav>
        <div className="nav-end">
          <LangSwitch lang={lang} t={t} />
          <a className="nav-cta" href="#contatti">{t.navCta}<span aria-hidden="true">→</span></a>
          {/* phone only: opens the page links, which the bar hides below 760px */}
          <button type="button" className="burger" aria-expanded={open} aria-controls="nav-links" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
      </div>
    </header>
  );
}

function Bento({b, cta, href}) {
  const ref = useRef(null);
  // phones show the grid scaled down to fit: the scale is the free width over the grid's own fixed width
  useEffect(() => {
    const el = ref.current, fit = () => {
      const p = el.parentElement, k = Math.min(1, (p.clientWidth - 2 * parseFloat(getComputedStyle(p).paddingLeft)) / el.offsetWidth);
      el.style.setProperty('--bz', k);
      el.style.setProperty('--bzm', `${-el.offsetHeight * (1 - k)}px`); // scaling does not shrink the box, so pull up what follows
    };
    fit(); addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);
  return (
    <div className="bento r" ref={ref}>
      <article className="card integ">
        <h3 className="card-t">{b.integ.t}</h3>
        <div className="flow-d">
          <ul>{b.integ.nodes.map((n) => <li key={n}>{n}</li>)}</ul>
          <svg viewBox="0 0 60 120" aria-hidden="true" preserveAspectRatio="none"><path d="M0 15 H30 V60 M0 45 H30 M0 75 H30 M0 105 H30 V60 M30 60 H60" fill="none" stroke="currentColor" strokeWidth="1"/></svg>
          <span className="out">{b.integ.out}</span>
        </div>
      </article>
      <article className="card ops">
        <h3 className="card-t">{b.ops.t}</h3>
        <ul className="bars">{b.ops.rows.map((r, i) => <li key={r}><span>{r}</span><i style={{'--w': ['78%', '54%', '66%'][i]}} /></li>)}</ul>
      </article>
      <article className="card core">
        <h3 className="card-t">{b.core.t}</h3>
        <p>{b.core.d}</p>
        <pre className="snip" aria-hidden="true"><code><i>on</i>(<s>'booking'</s>, b =&gt; {'{'}{'\n'}  list.<i>add</i>(b.guest);{'\n'}  <i>notify</i>(b);{'\n'}{'}'});</code></pre>
      </article>
      <article className="card data">
        <h3 className="card-t">{b.data.t}</h3>
        <span className="chart-kpi" aria-hidden="true">+18%</span>
        <div className="chart" aria-hidden="true">
          <svg viewBox="0 0 210 90" preserveAspectRatio="none">
            <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".35"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs>
            {[22, 45, 68].map((y) => <line key={y} x1="0" x2="210" y1={y} y2={y} className="grid" />)}
            {[38, 30, 46, 41, 58, 72, 64].map((h, k) => <rect key={k} x={k * 30 + 9} y={90 - h} width="12" height={h} rx="2" className={k === 5 ? 'bar on' : 'bar'} />)}
            <path d="M15 66 C30 64 35 70 45 68 S65 56 75 58 S95 60 105 54 S125 40 135 38 S155 22 165 20 S185 28 195 26" fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke"/>
            <path d="M15 66 C30 64 35 70 45 68 S65 56 75 58 S95 60 105 54 S125 40 135 38 S155 22 165 20 S185 28 195 26 V90 H15Z" fill="url(#g)"/>
          </svg>
          <span className="chart-dot" />
        </div>
        <ol className="chart-x" aria-hidden="true">{b.data.days.map((d, k) => <li key={k} className={k === 5 ? 'on' : undefined}>{d}</li>)}</ol>
      </article>
      <article className="card secure">
        <div className="shield" aria-hidden="true">
          <span className="ring" /><span className="ring r2" />
          <svg viewBox="0 0 64 72">
            <defs>
              <linearGradient id="sh" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="oklch(72% 0.15 250)"/><stop offset="1" stopColor="oklch(42% 0.2 262)"/></linearGradient>
              <linearGradient id="sh2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".35"/><stop offset=".5" stopColor="#fff" stopOpacity="0"/></linearGradient>
            </defs>
            <path d="M32 3 58 12.5v20.5c0 17-11 29.5-26 35.5C17 62.5 6 50 6 33V12.5Z" fill="url(#sh)"/>
            <path d="M32 3 58 12.5v20.5c0 17-11 29.5-26 35.5C17 62.5 6 50 6 33V12.5Z" fill="url(#sh2)" stroke="oklch(88% 0.08 250 / .6)" strokeWidth="1"/>
            <rect x="22" y="33" width="20" height="15" rx="3.5" fill="#fff"/>
            <path d="M25.5 33v-4a6.5 6.5 0 0 1 13 0v4" fill="none" stroke="#fff" strokeWidth="3"/>
            <circle cx="32" cy="39.5" r="2.2" fill="oklch(42% 0.2 262)"/><path d="M32 40.5v3.5" stroke="oklch(42% 0.2 262)" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <h3 className="card-t">{b.secure.t}</h3>
      </article>
      <article className="card db">
        <h3 className="card-t">{b.db.t}</h3>
        <div className="db-d">
          <svg className="dbi" viewBox="0 0 56 64" aria-hidden="true">
            <defs><linearGradient id="dbg" x1="0" x2="1"><stop offset="0" stopColor="oklch(46% 0.19 262)"/><stop offset=".55" stopColor="oklch(66% 0.16 250)"/><stop offset="1" stopColor="oklch(40% 0.18 262)"/></linearGradient></defs>
            {[44, 26, 8].map((y) => (
              <g key={y}>
                <path d={`M6 ${y}v10c0 4 9.8 7 22 7s22-3 22-7V${y}`} fill="url(#dbg)"/>
                <ellipse cx="28" cy={y} rx="22" ry="7" fill="oklch(78% 0.11 250)"/>
                <ellipse cx="28" cy={y} rx="22" ry="7" fill="none" stroke="#fff" strokeOpacity=".5"/>
                <circle cx="42" cy={y + 11} r="1.6" fill="oklch(90% 0.08 160)"/>
              </g>
            ))}
          </svg>
          <table className="dbt">
            <thead><tr><th>{b.db.cols[0]}</th><th>{b.db.cols[1]}</th></tr></thead>
            <tbody>{b.db.rows.map(([n, c]) => <tr key={n}><td><code>{n}</code></td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
      </article>
      <article className="card auto">
        <div className="core-glow" aria-hidden="true" />
        <h3 className="card-t">{b.auto.t}</h3>
        <p className="auto-d">{b.auto.d}</p>
        <div className="wf" aria-hidden="true">
          <span className="node on"><i />{b.auto.trigger}</span>
          <span className="vl" />
          <span className="node cond">{b.auto.cond}</span>
          <div className="br"><span className="node">{b.auto.yes}</span><span className="node">{b.auto.no}</span></div>
          <span className="node">{b.auto.end}</span>
        </div>
        <div className="log">
          <span className="log-t">{b.auto.logT}</span>
          <ul>{b.auto.log.map(([h, x]) => <li key={h}><time>{h}</time><span>{x}</span><i aria-hidden="true">✓</i></li>)}</ul>
        </div>
        <span className="switch" aria-hidden="true"><i /></span>
      </article>
      <article className="card feed">
        <h3 className="card-t">{b.feed.t}</h3>
        <div className="cx">
          <div className="cx-msg"><p>{b.feed.msg[0]}</p><time>{b.feed.msg[1]}</time></div>
          <div className="cx-row cx-rev">
            <span className="stars" aria-label="5/5">★★★★★</span>
            <p>“{b.feed.review[0]}” <span>{b.feed.review[1]}</span></p>
          </div>
          <div className="cx-row cx-sub">
            <span className="cx-card" aria-hidden="true">PASS</span>
            <p>{b.feed.sub[0]}<span>{b.feed.sub[2]}</span></p>
            <em>{b.feed.sub[1]}</em>
          </div>
        </div>
      </article>
      <article className="card custom">
        <span className="plus" aria-hidden="true">+</span>
        <div className="custom-txt">
          <h3 className="card-t">{b.custom.t}</h3>
          <p>{b.custom.d}</p>
        </div>
        <a className="nav-cta custom-cta" href={href}>{cta}<span aria-hidden="true">→</span></a>
      </article>
    </div>
  );
}

// Isometric scene: the shared data layer is a plane floating above; every product tile below is wired up to it.
function Net({n}) {
  return (
    <div className="iso" role="img" aria-label={n.label}>
      <div className="iso-scene" aria-hidden="true">
        <div className="iso-base">
          {n.nodes.map((x) => <div key={x} className="iso-tile"><span>{x}</span><i className="iso-wire" /></div>)}
        </div>
        <div className="iso-top">
          <svg className="cyl" viewBox="0 0 40 48"><ellipse cx="20" cy="8" rx="16" ry="5" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1.5"/><path d="M4 8v32c0 2.8 7.2 5 16 5s16-2.2 16-5V8M4 24c0 2.8 7.2 5 16 5s16-2.2 16-5" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>
          <span>{n.layer}</span>
        </div>
      </div>
    </div>
  );
}

function Sectors({t}) {
  const [tab, setTab] = useState('bar');
  return (
    <section id="settori" className="sec">
      <div className="wrap">
        <div className="sec-head">
          <Heading level={2} className="h2 r">{t.sectorsH}</Heading>
        </div>
        <div className="sx r">
          <ul className="sx-list">
            {t.sectors.map((x) => (
              <li key={x.id}>
                <button type="button" className={x.id === 'custom' ? 'sx-custom' : undefined} aria-pressed={x.id === tab} aria-controls="sx-panel" onClick={() => setTab(x.id)} onMouseEnter={() => setTab(x.id)}>
                  {x.tab}
                </button>
              </li>
            ))}
          </ul>
          {/* every panel shares one grid cell, so the section keeps the tallest height and nothing below shifts */}
          <div className="sx-panels" id="sx-panel" aria-live="polite">
            {t.sectors.map((x) => (
              <div className="sx-panel" key={x.id} aria-hidden={x.id !== tab || undefined}>
                <h3 className="sx-t">{x.title}</h3>
                <ul className="sx-items">
                  {x.items.map(([h, d]) => <li key={h}><h4>{h}</h4><p>{d}</p></li>)}
                </ul>
                {x.cta && <a className="nav-cta sx-cta" href={t.contact} tabIndex={x.id === tab ? undefined : -1}>{x.cta}<span aria-hidden="true">→</span></a>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Timeline slider: dragging it lights the stages up in order; stages ahead of it stay dimmed.
function Stages({t}) {
  const [p, setP] = useState(.15);
  const max = t.stages.length - 1;
  const at = t.stages[Math.round(p)];
  return (
    <>
      <div className="tf r">
        <input type="range" min="0" max={max} step="0.01" value={p} onChange={(e) => setP(+e.target.value)}
          aria-label={t.tfLabel} aria-valuetext={`${at[0]} ${at[1]}`} style={{'--p': p / max}} />
      </div>
      <ol className="stages">
        {t.stages.map(([n, h, d], i) => (
          <li className="stage glass r" key={n} style={{'--lit': Math.max(0, Math.min(1, p - i + 1))}}>
            <span className="stage-n">{n}</span>
            <Heading level={3} className="h3">{h}</Heading>
            <Text color="secondary" as="p" display="block">{d}</Text>
          </li>
        ))}
      </ol>
    </>
  );
}

function Copy({t}) {
  const [done, setDone] = useState(false);
  const label = done ? t.copied : t.copy;
  return (
    <button type="button" className={'copy' + (done ? ' is-done' : '')} aria-label={label} title={label} onClick={() => navigator.clipboard.writeText(MAIL).then(() => { setDone(true); setTimeout(() => setDone(false), 1800); })}>
      {done ? <span className="copied" aria-live="polite">{t.copied}</span> : <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.6"/><path d="M15.5 5.5v-.5a2 2 0 0 0-2-2H6a2.5 2.5 0 0 0-2.5 2.5v7.5a2 2 0 0 0 2 2h.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>}
    </button>
  );
}

// Menu pages: each path shows one section on its own page. Unknown paths fall back to home.
const PAGES = {'/sectors': 0, '/how-we-work': 1, '/pricing': 2, '/about': 3};
const path = location.pathname.replace(/^\/it(?=\/|$)/, '').replace(/\/$/, '');
const page = PAGES[path];
const paid = path === '/payment-complete'; // where Stripe sends the customer after paying
const policies = path === '/policies';

function How({t}) {
  return (
    <section id="come" className="sec">
      <div className="wrap">
        <div className="sec-head how-head">
          <Heading level={2} className="h2 r">{t.howH}</Heading>
        </div>
        <Stages t={t} />
      </div>
    </section>
  );
}

function About({t}) {
  return (
    <section id="noi" className="sec">
      <div className="wrap us">
        <div>
          <Heading level={2} className="h2 r">{t.usH}</Heading>
          <Text color="secondary" as="p" display="block" className="r us-p">{t.usP}</Text>
        </div>
        <ul className="people r">
          <li className="glass"><span className="pname">Ludovico Fallace</span><span className="prole">{t.role}</span></li>
          <li className="glass"><span className="pname">Emanuele Solerio</span><span className="prole">{t.role}</span></li>
        </ul>
      </div>
    </section>
  );
}

function Contact({t}) {
  return (
    <section id="contatti" className="sec">
      <div className="wrap">
        <div className="end glass r">
          <div className="beam beam-end" aria-hidden="true" />
          <Heading level={2} className="h2 end-h">{t.endH}</Heading>
          <Text color="secondary" as="p" display="block" className="end-p">{t.endP}</Text>
          <div className="end-row">
            <Button label={t.ctaMain} href={t.contact} variant="primary" size="lg" className="btn-blue" />
            <Link href={`mailto:${MAIL}`} hasUnderline isStandalone>{MAIL}</Link>
            <Copy t={t} />
          </div>
          <p className="also">{t.alsoMail}{' '}
            <Link href="mailto:info@elxentertainment.online">info@elxentertainment.online</Link>{' · '}
            <Link href="mailto:info@elxentertainment.it">info@elxentertainment.it</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

// One block of a menu page: heading and text, then optional cards, pricing plans or founders.
function PageBlock({b, t}) {
  return (
    <section className={'sec pg' + (b.logos ? ' pg-center' : '')}>
      <div className="wrap">
        {b.cols && <div className="pg-cols">{b.cols.map(([h, p]) => <div key={h}><Heading level={2} className="h2 r">{h}</Heading><Text color="secondary" as="p" display="block" className="pg-p r">{p}</Text></div>)}</div>}
        {b.h && <Heading level={2} className="h2 r">{b.h}</Heading>}
        {b.p && <Text color="secondary" as="p" display="block" className="pg-p r">{b.p}</Text>}
        {b.logos && <ul className="pg-logos r">{b.logos.map(([n, src]) => <li key={n}><img src={src} alt="" width="60" height="60" />{n}</li>)}</ul>}
        {b.items && (
          <ul className="pg-grid r">
            {b.items.map(([h, d]) => <li key={h} className="glass"><h3 className="card-t">{h}</h3><p>{d}</p></li>)}
          </ul>
        )}
        {b.plans && (
          <ul className="offers r">
            {b.plans.map((x) => (
              <li key={x.name} className={'offer' + (x.featured ? ' hi' : '')}>
                <h2 className="plan-n">{x.name}</h2>
                <p className="plan-p">{x.price}{x.badge && <span className="plan-badge">{x.badge}</span>}</p>
                <div className="offer-groups">
                  {x.points.map(([g, list]) => (
                    <div key={g} className="offer-group">
                      <h3 className="offer-g">{g}</h3>
                      <ul className="offer-list">{list.map((p) => <li key={p}><span className="yes" aria-hidden="true">✓</span>{p}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <a className="nav-cta" href={x.href || t.contact}>{x.cta}<span aria-hidden="true">→</span></a>
              </li>
            ))}
          </ul>
        )}
        {b.people && (
          <ul className="people pg-people r">
            <li className="glass"><span className="pname">Ludovico Fallace</span><span className="prole">{t.role}</span></li>
            <li className="glass"><span className="pname">Emanuele Solerio</span><span className="prole">{t.role}</span></li>
          </ul>
        )}
      </div>
    </section>
  );
}

export default function App() {
  const lang = IT ? 'it' : 'en';
  const t = copy[lang];
  useReveal(lang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
    if (paid) document.title = `${t.paid.h} \u00b7 ELX Entertainment`;
    else if (policies) document.title = `${t.policies.h} \u00b7 ELX Entertainment`;
    else if (page !== undefined) document.title = `${t.nav[page][1]} \u00b7 ELX Entertainment`;
    if (paid) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.append(m); }
  }, [lang, t]);
  return (
    <Theme theme={neutralTheme} mode="dark">
      <a className="skip" href="#main">{t.skip}</a>
      <Nav lang={lang} t={t} />
      <main id="main">
        {paid ? (<>
          <header className="page-top paid-top" id="top">
            <div className="beam" aria-hidden="true" />
            <Glyphs />
            <div className="page-head wrap">
              <Heading level={1} className="h2 page-h r">{t.paid.h}</Heading>
              <Text type="large" color="secondary" as="p" display="block" className="page-lead r">{t.paid.lead}</Text>
            </div>
          </header>
          <section className="sec pg paid">
            <div className="wrap">
              <ul className="pg-grid r">{t.paid.items.map(([h, d]) => <li key={h} className="glass"><h3 className="card-t">{h}</h3><p>{d}</p></li>)}</ul>
              <div className="cta r"><Button label={t.paid.back} href={pre + '/'} variant="primary" size="lg" className="btn-blue" /></div>
            </div>
          </section>
        </>) : policies ? (<>
          <header className="page-top" id="top">
            <div className="beam" aria-hidden="true" />
            <Glyphs />
            <div className="page-head wrap">
              <Heading level={1} className="h2 page-h r">{t.policies.h}</Heading>
            </div>
          </header>
          {t.policies.blocks.map(([h, p]) => <PageBlock key={h} b={{h, p}} t={t} />)}
        </>) : page === undefined ? (<>
        <section className="hero" id="top">
          <div className="beam" aria-hidden="true" />
          <Glyphs />
          <Ball />
          <div className="wrap hero-in">
            <Heading level={1} className="h1 r">{t.h1}</Heading>
            <Text type="large" color="secondary" as="p" display="block" className="lead r">{t.lead}</Text>
            <div className="cta r">
              <Button label={t.ctaMain} href={t.contact} variant="primary" size="lg" className="btn-blue" />
              <Button label={t.ctaHow} href="#what-we-do" variant="ghost" size="lg" />
            </div>
          </div>
        </section>

        <div className="ticker" aria-label={t.tickerLabel}>
          {[0, 1].map((k) => (
            <ul className="giro" key={k} aria-hidden={k === 1 || undefined}>
              {t.ticker.map((x) => <li key={x}>{x}</li>)}
            </ul>
          ))}
        </div>

        <div className="wrap bento-wrap" id="what-we-do"><Bento b={t.bento} cta={t.ctaMain} href={t.contact} /></div>

        <section className="sec why">
          <div className="wrap why-in">
            <div>
              <Heading level={2} className="h2 r">{t.whyH}</Heading>
              <Text color="secondary" as="p" display="block" className="why-p r">{t.whyP}</Text>
              <ol className="pillars r">
                {t.why.map(([h, d]) => <li key={h}><h3>{h}</h3><p>{d}</p></li>)}
              </ol>
            </div>
            <figure className="fig r">
              <Net n={t.net} />
              <figcaption>{t.net.cap}</figcaption>
            </figure>
          </div>
        </section>

        <Sectors t={t} />
        <How t={t} />
        <About t={t} />
        </>) : (<>
          <header className="page-top" id="top">
            <div className="beam" aria-hidden="true" />
            <Glyphs />
            <div className="page-head wrap">
              <Heading level={1} className="h2 page-h r">{t.nav[page][1]}</Heading>
              <Text type="large" color="secondary" as="p" display="block" className="page-lead r">{pages[lang][page].lead}</Text>
            </div>
          </header>
          {pages[lang][page].blocks.map((b, i) => <PageBlock key={i} b={b} t={t} />)}
        </>)}
        {!paid && <Contact t={t} />}
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <a href={pre + '/'} aria-label={t.home}><img src="/logo-bianco.png" alt="ELX Entertainment" width="834" height="262" /></a>
              <p>{t.h1}</p>
            </div>
            <nav className="foot-col" aria-label={t.footPages}>
              <h2>{t.footPages}</h2>
              <a href={pre + '/'}>{t.footHome}</a>
              {t.nav.map(([h, l]) => <a key={h} href={pre + h}>{l}</a>)}
            </nav>
            <div className="foot-col">
              <h2>{t.footContact}</h2>
              <a href={`mailto:${MAIL}`}>{MAIL}</a>
            </div>
          </div>
          <div className="foot-bar">
            <span>© 2026 ELX Entertainment</span>
            {/* Quando disponibili, aggiungere ragione sociale, partita IVA e sede legale */}
            <span className="foot-links"><a href={pre + '/policies'}>{t.policies.h}</a><a href="/sitemap.xml">{t.sitemap}</a><a href="#top">{t.top}</a></span>
          </div>
        </div>
      </footer>
    </Theme>
  );
}
