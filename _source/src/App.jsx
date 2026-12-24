import {Fragment} from 'react';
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

// shortcut: the main countries only; add a full list if requests come from elsewhere
const CODES = [['IT', '39'], ['US', '1'], ['CA', '1'], ['GB', '44'], ['IE', '353'], ['FR', '33'], ['DE', '49'], ['ES', '34'], ['PT', '351'], ['CH', '41'], ['AT', '43'], ['NL', '31'], ['BE', '32'], ['LU', '352'], ['DK', '45'], ['SE', '46'], ['NO', '47'], ['FI', '358'], ['PL', '48'], ['CZ', '420'], ['RO', '40'], ['GR', '30'], ['HR', '385'], ['SI', '386'], ['SM', '378'], ['MT', '356'], ['AL', '355'], ['TR', '90'], ['AE', '971'], ['SA', '966'], ['IL', '972'], ['IN', '91'], ['CN', '86'], ['HK', '852'], ['JP', '81'], ['KR', '82'], ['SG', '65'], ['AU', '61'], ['NZ', '64'], ['BR', '55'], ['AR', '54'], ['MX', '52'], ['ZA', '27'], ['EG', '20'], ['MA', '212']];

// Static site: the Worker in worker/ emails the request to us.
function DemoForm({t}) {
  const [count, setCount] = useState(0);
  const [state, setState] = useState('idle');
  useEffect(() => {
    if (state !== 'sent') return;
    const id = setTimeout(() => setState('idle'), 4000);
    return () => clearTimeout(id);
  }, [state]);
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const data = {...Object.fromEntries(new FormData(form))};
      data.phone = `${data.code} ${data.phone}`; delete data.code;
      data.updates_consent ??= 'no';
      const r = await fetch('https://api.elxentertainment.com/demo', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(data), signal: AbortSignal.timeout(20000)}); // a stalled service ends in the failed message
      const out = await r.json();
      if (!r.ok || String(out.success) !== 'true') throw new Error(out.message);
      form.reset(); setState('sent');
    } catch { setState('failed'); }
  };
  return (
    <form className="demo-form r" onReset={() => setCount(0)} onSubmit={send}>
      <div className="demo-card">
      <div className="demo-fields">
      {[['name', 'text', 'name', true], ['email', 'email', 'email', true], ['phone', 'tel', 'tel', true], ['company', 'text', 'organization', true]].map(([k, type, auto, required]) => (
        <div key={k} className={k === 'phone' ? 'demo-phone' : 'demo-row'}>
        {k === 'phone' && <select name="code" aria-label={t.code} autoComplete="tel-country-code" defaultValue={IT ? '+39' : '+1'}>{CODES.map(([c, n]) => <option key={c} value={'+' + n}>{c} +{n}</option>)}</select>}
        <label><span>{t[k]} <b aria-hidden="true">*</b></span><input name={k} type={type} autoComplete={auto} required={required} placeholder=" "
          {...(k === 'phone' && {inputMode: 'numeric', autoComplete: 'tel-national', onInput: (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 15); }})}
          {...(k === 'email' && {pattern: '[^\\s@<>,;]+@[^\\s@<>,;]+\\.[^\\s@<>,;]+', maxLength: 50, onInput: (e) => { if (e.target.value.includes('/')) e.target.value = e.target.value.replace(/\//g, ''); }})}
          {...(k === 'company' && {maxLength: 100})}
          {...(k === 'name' && {maxLength: 50, onInput: (e) => { e.target.value = e.target.value.replace(/[\/_,.]/g, ''); }})} /></label>
        </div>
      ))}
      <label><span>{t.message} <b aria-hidden="true">*</b><small>{count}/200</small></span><textarea name="message" rows="4" maxLength={200} onInput={(e) => { e.target.value = e.target.value.replace(/[\/\[\]<>=+]/g, ''); setCount(e.target.value.length); }} required placeholder=" " /></label>
        <div className="demo-ticks">
        <label className="demo-terms"><input type="checkbox" name="terms" required onInvalid={(e) => { e.preventDefault(); e.target.focus(); }} /><span>{t.accept} <a href={pre + '/policies/'} target="_blank" rel="noopener">{t.terms}</a></span></label>
        {/* required: covers replying to this request only; marketing stays in the optional box below (GDPR art. 7) */}
        <label className="demo-terms"><input type="checkbox" name="contact_consent" value="yes" required onInvalid={(e) => { e.preventDefault(); e.target.focus(); }} /><span>{t.consent}</span></label>
        <label className="demo-terms"><input type="checkbox" name="updates_consent" value="yes" /><span>{t.updates}</span></label>
        </div>
      </div>
      </div>
      {/* bots fill every field: the Worker drops requests where this hidden one has a value */}
      <input type="text" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{display: 'none'}} />
      <button type="submit" className="nav-cta" disabled={state === 'sending' || state === 'sent'}>{state === 'sending' ? t.sending : state === 'sent' ? t.done : <>{t.send}<span aria-hidden="true">→</span></>}</button>
      <p role="status">{state === 'sent' ? t.sent : state === 'failed' ? t.failed : ''}</p>
    </form>
  );
}

function useReveal(lang) {
  useEffect(() => {
    const els = [...document.querySelectorAll('.r:not(.v)')];
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('v')); return; }
    const o = new IntersectionObserver((v) => v.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('v'); o.unobserve(e.target); } }), {rootMargin: '0px 0px -40px'}); // any part in view, not a share: tall blocks would stay hidden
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
const demoPage = path === '/free-demo';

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

// "elx install": a 2.4s progress bar with file names flicking past, then the ELX mark drawn in characters.
const FILES = ['core/router.ts', 'ui/theme.css', 'auth/session.ts', 'api/bookings.ts', 'ui/Calendar.tsx', 'db/schema.sql', 'pay/checkout.ts', 'jobs/reminders.ts', 'ui/Dashboard.tsx', 'config/venue.json', 'lib/i18n.ts', 'api/webhooks.ts', 'ui/icons.svg'];
// ASCII ELX picked by the owner; keep it character for character
const LOGO = " _____ __    __ __\n|   __|  |  |  |  |\n|   __|  |__|-   -|\n|_____|_____|__|__|";
const STEPS = 60;

function Install() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setI(STEPS);
    let tick;
    const start = setTimeout(() => { tick = setInterval(() => setI((v) => Math.min(STEPS, v + 1)), 15); }, 600);
    return () => { clearTimeout(start); clearInterval(tick); };
  }, []);
  const full = Math.round((i / STEPS) * 20);
  return (<>
    <span className="cmd" style={{'--d': '0s'}}><em className="t-ok">$</em> elx install</span>
    <span className="bar" style={{'--d': '.6s'}}>[{'#'.repeat(full)}{'.'.repeat(20 - full)}] {Math.round((i / STEPS) * 100)}% {i < STEPS ? FILES[i % FILES.length] : 'done'}</span>
    <span className="art" style={{'--d': '1.7s'}} role="img" aria-label="ELX">{LOGO}</span>
  </>);
}

// The work told as a terminal session; lines starting with $ are the commands.
// one drawing per promise: a handshake, owning data (database, shield, key)
const ART = [
  <g className="shake">
    {/* two arms, two hands clasped: the tinted one reaches over, the white one's fingers close underneath */}
    <path className="suit" d="M0 46 62 60 48 146 0 152z" />
    <path className="cuff" d="M60 56 80 60 66 152 44 148z" />
    <path className="suit" d="M300 46 238 60 252 146 300 152z" />
    <path className="cuff" d="M240 56 220 60 234 152 256 148z" />
    <path className="other" d="M223 72C204 72 190 58 169 60c-16 1-25 9-36 19l-19 19c-10 11 3 25 16 17l25-18 24 19 36 29 20-11z" />
    <path className="mine" d="M77 72c17 0 28-12 47-10l22 6-32 31c-10 11 3 26 16 18l25-18 52 42c10 9-3 24-14 15l-19-15c10 9-2 24-13 16l-15-12c10 9-3 23-13 15l-13-10c6 11-9 20-18 11l-36-29z" />
    <path d="m155 141-14-11M141 156l-12-10" />
  </g>,
  null, // Clear costs shows the billing steps instead
];

// billing as a top-down flow: what we are told feeds the price, then the work, then the invoice
const BILL_ICONS = [
  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6" />,
  <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />,
  <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />,
];
// data ownership: a server with a lock under it
const SERVER = (
  <svg className="pg-art pg-shield" viewBox="30 93 240 188" aria-hidden="true">
    {[108, 138, 168, 198].map((y) => (
      <g key={y}>
        <rect className="unit" x="96" y={y} width="108" height="24" rx="6" />
        <circle className="led" cx="112" cy={y + 12} r="3.500" /><circle className="led" cx="124" cy={y + 12} r="3.500" />
        <path d={`M150 ${y + 12}h40`} />
      </g>
    ))}
    <rect className="membrane" x="89" y="101" width="122" height="172" rx="16" />
    <circle className="seal" cx="150" cy="248" r="18" />
    <path className="lock" d="M142 247h16v11h-16zM145 247v-4a5 5 0 0 1 10 0v4" />
  </svg>
);

function BillFlow({inputs, steps}) {
  return (
    <svg className="pg-art pg-flowchart" viewBox="0 0 300 408" role="img" aria-label={[inputs.join(', '), ...steps.map((s) => s.join(', '))].join('. ')}>
      <path className="wire" d="M50 32v8q0 6 6 6h188q6 0 6-6v-8M150 32v24M150 154v28M150 280v28" />
      {inputs.map((t, i) => <g key={t}><rect className="pill" x={4 + i * 100} y="4" width="92" height="28" rx="14" /><text className="chip" x={50 + i * 100} y="23">{t}</text></g>)}
      {steps.map(([t, d], i) => {
        const y = 56 + i * 126;
        return (
          <g key={t}>
            {/* the invoice closes the flow: a white tile with one thin ring */}
            {i === 2 && <rect className="halo" x="118" y={y - 6} width="64" height="64" rx="17" />}
            <rect className={i === 2 ? 'tile seal' : i ? 'tile' : 'tile key'} x="124" y={y} width="52" height="52" rx="12" />
            <g className={i === 2 ? 'seal-icon' : undefined} transform={`translate(138 ${y + 14})`}>{BILL_ICONS[i]}</g>
            <text x="150" y={y + (i === 2 ? 80 : 74)}>{t}</text>
            <text className="sub" x="150" y={y + (i === 2 ? 97 : 91)}>{d}</text>
            {i < 2 && <circle className="node" cx="150" cy={y + 112} r="4" />}
          </g>
        );
      })}
    </svg>
  );
}

function Launch({items, label}) {
  return (
    <div className="arc r">
      <svg viewBox="0 0 1000 480" preserveAspectRatio="none" aria-hidden="true">
        {/* userSpaceOnUse: a box-relative gradient would not paint the flat bottom thread */}
        <defs><linearGradient id="arc-fade" gradientUnits="userSpaceOnUse" x1="0" y1="120" x2="0" y2="360"><stop offset="0" stopColor="var(--accent)" stopOpacity="0" /><stop offset="1" stopColor="var(--accent)" /></linearGradient><linearGradient id="arc-end" gradientUnits="userSpaceOnUse" x1="900" y1="0" x2="1000" y2="0"><stop offset="0" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent)" stopOpacity=".35" /></linearGradient></defs>
        {Array.from({length: 25}, (_, i) => <line key={`c${i}`} className="arc-thread" x1={1000 * i / 24} y1="480" x2="1000" y2={480 - 360 * i / 24} />)}
        <path className="arc-line" d="M0 480Q475 180.75 950 125.2" />
        <path className="arc-line arc-tail" d="M950 125.2Q975 122.25 1000 120" />
      </svg>
      {/* phones: the same curve stood on end, time running down; x = 1-sqrt(1-t), so the dots sit exactly on it */}
      <svg className="arc-v" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({length: 25}, (_, i) => <line key={i} className="arc-thread" x1="0" y1={i * 100 / 24} x2={i * 100 / 24} y2="100" />)}
        <path className="arc-line" d="M0 0Q50 100 100 100" />
      </svg>
      <span className="arc-zero" aria-hidden="true" />
      <span className="arc-label">{label}</span>
      <ol>
        {items.map(([h, d], n) => {
          const t = [.175, .357, .547, .745][n]; // equal lengths along the curve from Launch to the dashes
          return <li key={h} style={{'--v': 1 - Math.sqrt(1 - (n + .5) / items.length), '--x': `${t * 100}%`, '--y': `${100 * (1 - t) ** 2 + 68.75 * t * (1 - t) + 25 * t * t}%`}}><div className="arc-card glass" tabIndex={0} onClick={(e) => e.currentTarget.classList.toggle('open')}><h3 className="card-t">{n === 2 && <svg className="arc-chat arc-before" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.500-4.500L4 8M4 3v5h5M4 13a8 8 0 0 0 14.500 4.500L20 16M20 21v-5h-5" /></svg>}{h.endsWith('...') ? <>{h.slice(0, -3)}<span className="arc-dots">...</span></> : h}{n === 1 && <svg className="arc-chat" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 12l-8.500 8.500a2.120 2.120 0 0 1-3-3L12 9M18 15l4-4M21.500 11.500l-1.900-1.900A2 2 0 0 1 19 8.200V7l-2.300-2.300a6 6 0 0 0-4.200-1.700H9l.900.900A6 6 0 0 1 12 8.400V10l2 2h1.200a2 2 0 0 1 1.400.600l1.900 1.900" /></svg>}{n === items.length - 1 && <svg className="arc-chat" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.500 3h11A2.500 2.500 0 0 1 20 5.500v8a2.500 2.500 0 0 1-2.500 2.500H10l-4.500 4v-4A2.500 2.500 0 0 1 4 13.500z" /><path d="M8 8h8M8 11.500h5" /></svg>}</h3><p><span>{d}</span></p><button type="button" className="arc-x" aria-label={IT ? 'Chiudi' : 'Close'}>×</button></div></li>;
        })}
      </ol>
    </div>
  );
}

function Terminal({lines}) {
  const now = new Date(); // when this page was loaded or refreshed, written like macOS Terminal does
  return (
    <div className="term r">
      <div className="term-bar" aria-hidden="true"><i /><i /><i /></div>
      <pre onAnimationStart={(e) => {
        const box = e.currentTarget, line = e.target;
        box.scrollTop = Math.max(box.scrollTop, line.offsetTop + line.offsetHeight + 16 - box.clientHeight);
      }}>
        <span className="login">Last login: {now.toDateString().slice(0, 10)} {now.toTimeString().slice(0, 8)} on ttys002</span>
        <Install />
        {lines.map((l, n) => (
          // split keeps the marker, "quoted text", --flags and a "Label:" as their own pieces so each gets a terminal colour
          <span key={l} className={l[0] === '$' ? 'cmd' : ''} style={{'--d': `${2.3 + n * .7}s`}}>{l.split(/(^[$✓]|"[^"]*"|--\S+| [^ :]+:)/).map((x, i) => i % 2 ? <em key={i} className={x === '$' || x === '✓' ? 't-ok' : x[0] === '"' ? 't-str' : x[0] === '-' ? 't-opt' : 't-key'}>{x}</em> : x)}</span>
        ))}
        <span aria-hidden="true" style={{'--d': `${2.3 + lines.length * .7}s`}}><em className="t-ok">$</em> <b /></span>
      </pre>
    </div>
  );
}

// Feature grid for "How we price a project": one small wiring diagram per factor.
const chip = (x, y, w, label, on) => <g key={label} className={on ? 'pf-chip on' : 'pf-chip'}><rect x={x} y={y - 16} width={w} height="32" rx="9" /><text x={x + w / 2} y={y + 5}>{label}</text></g>;
// Time units sliding under the bezel: once it scrolls into view it steps through them and stops at the last.
function Units({list}) {
  return <g>{list.slice(-3).map((label, k) => <g key={label} className={k === 1 ? 'pf-unit on' : 'pf-unit'} style={{transform: `translateX(${70 + k * 110}px)`, opacity: k === 1 ? 1 : .4}}><text y="160">{label}</text></g>)}</g>;
}
// "Scope": a void of choices streaming past, each on its own golden-angle heading so they never bunch up.
function ScopeView({c}) {
  return (
    <svg className="pf-art pf-void" viewBox="0 0 360 240" aria-hidden="true">
      {c.map((label, k) => {
        const turn = k * 2.39996, far = 150 + (k % 3) * 40;
        return <g key={label} className="pf-speck" style={{'--x': `${Math.cos(turn) * far}px`, '--y': `${Math.sin(turn) * far * .66}px`, '--d': `${-18 * ((k * 7) % c.length) / c.length}s`}}>
          <text y="4">{label}</text>
        </g>;
      })}
    </svg>
  );
}

function PriceArt({i, c}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, {threshold: .8});
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} className={seen ? 'pf-art seen' : 'pf-art'} viewBox={i === 1 ? '0 -20 360 220' : '0 0 360 200'} aria-hidden="true">
      {i === 1 && <>
        {/* the product in the middle; each cable runs in from a side and turns once into its top or bottom, so none cross */}
        {[-1, 1].map((flip) => [-1, 1].map((side) => Array.from({length: 5}, (_, k) => {
          const x = 180 + flip * 166, y = 100 + side * (88 - k * 12);
          return <g key={`${flip} ${side} ${k}`}><path className="pf-wire cable" d={`M${x} ${y}H${180 + flip * (28 + k * 9)}Q${180 + flip * (22 + k * 9)} ${y} ${180 + flip * (22 + k * 9)} ${y - side * 6}V${100 + side * 16}`} /><circle className="pf-pin cable" cx={x} cy={y} r="2.5" /></g>;
        })))}
        {/* and a few straight ones down the middle */}
        {[-1, 1].map((side) => [-10, 0, 10].map((dx) => <g key={`${side} ${dx}`}><path className="pf-wire cable" d={`M${180 + dx} ${100 + side * 88}V${100 + side * 16}`} /><circle className="pf-pin cable" cx={180 + dx} cy={100 + side * 88} r="2.5" /></g>))}
        <g className="pf-legend"><circle cx="148" cy="-9" r="2" /><text x="155" y="-6">{c[5]}</text></g>
        <g className="pf-product">{chip(110, 100, 140, c[4], true)}</g>
      </>}
      {i === 2 && <>
        {/* bezel scale: a tick every step, longer every fifth, the three milestones tallest and lit; time units slide under it */}
        {Array.from({length: 41}, (_, k) => {
          const x = 180 + (k - 20) * 110 / 15, main = k === 5 || k === 20 || k === 35, h = main ? (k === 20 ? 30 : 21) : k % 5 ? 8 : 16;
          return <line key={k} className={main ? 'pf-tick on' : 'pf-tick'} x1={x} x2={x} y1={90 - h / 2} y2={90 + h / 2} />;
        })}
        <Units list={c} />
      </>}
      {i === 3 && c.map((label, k) => <g key={label} className="pf-row" style={{'--d': `${k * .8}s`}}>
        <rect className="casing" x="50" y={6 + k * 48} width="260" height="38" rx="10" />
        <rect className="bar" x="50" y={6 + k * 48} width="260" height="38" rx="10" />
        <text x="68" y={30 + k * 48}>{label}</text>
        <circle cx="284" cy={25 + k * 48} r="9" /><path d={`M280 ${25 + k * 48}l3 3 6-6`} />
      </g>)}
    </svg>
  );
}

// One block of a menu page: heading and text, then optional cards, pricing plans or founders.
// one line drawing per sector, in the order of the dropdown: club, bar, theatre, live, hospitality, organisers
const SECTOR_ICONS = [
  'M12 3v4M5 14a7 7 0 1 0 14 0a7 7 0 1 0-14 0M5 14h14M12 7c-4 4-4 10 0 14c4-4 4-10 0-14',
  'M4 5h16l-8 8zM12 13v7M8 20h8',
  'M4 4h16v8a8 8 0 0 1-16 0zM8 9h2M14 9h2M8.5 13.5q3.5 3 7 0',
  'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8',
  'M3 6v13M3 16h18v3M21 16v-4a3 3 0 0 0-3-3h-7v7M5 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4M8 14h3M13 14h3',
];

function PageBlock({b, t}) {
  // once, and again after fonts and late layout have settled, so the jump does not drift
  useEffect(() => {
    if (!b.id || location.hash !== '#' + b.id) return;
    const go = () => document.getElementById(b.id)?.scrollIntoView({behavior: 'instant'});
    go();
    document.fonts.ready.then(go);
    const late = setTimeout(go, 600);
    return () => clearTimeout(late);
  }, [b.id]);
  return (
    // the page renders after load, so a #link to a section has to be followed here
    <section id={b.id} className={'sec pg' + (b.logos ? ' pg-center' : '')}>
      <div className="wrap">
        {b.cols && <div className="pg-cols">{b.cols.map(([h, p]) => <div key={h}><Heading level={2} className="h2 r">{h}</Heading><Text color="secondary" as="p" display="block" className="pg-p r">{p}</Text></div>)}</div>}
        {b.terminal ? (
          <div className="pg-split">
            <div>
            {b.h && <Heading level={2} className="h2 r">{b.h}</Heading>}
            {b.p && <Text color="secondary" as="p" display="block" className="pg-p r">{b.p}</Text>}
            {b.soon && <p className="pg-soon r">{b.soon}</p>}
            </div>
            <Terminal lines={b.terminal} />
          </div>
        ) : (<>
        {b.arc && <div className="pg-price-row"><span className="pg-price"><Button label={IT ? 'Vedi i prezzi' : 'See pricing'} href={pre + '/pricing'} variant="primary" size="lg" className="btn-blue" /><Button label={IT ? 'Richiedi un preventivo' : 'Request a quote'} href={t.contact} variant="ghost" size="lg" /></span></div>}
        {b.h && <Heading level={2} className="h2 r">{b.h}</Heading>}
        {b.p && <Text color="secondary" as="p" display="block" className="pg-p r">{b.p}</Text>}
        </>)}
        {b.mail && <div className="pg-mail r"><Button label={b.mail} href={`mailto:${MAIL}?subject=${encodeURIComponent(b.h)}`} variant="primary" size="lg" className="btn-blue" /></div>}
        {b.logos && <ul className="pg-logos r">{b.logos.map(([n, src]) => <li key={n}><img src={src} alt="" width="60" height="60" />{n}</li>)}</ul>}
        {b.chips && <ul className="pf r">{b.items.map(([h, d], i) => <li key={h}><h3>{h}</h3><p>{d}</p>{i ? <PriceArt i={i} c={b.chips[i]} /> : <ScopeView c={b.chips[0]} />}</li>)}</ul>}
        {b.drop && <div className="pg-drop r">{b.items.map(([h, d, long, picks]) => (
          <details key={h}>
            {/* phones: collapse first, then drop [open], so the row keeps its open styling while it slides shut */}
            <summary onClick={(e) => {
              const d = e.currentTarget.parentNode, box = d.querySelector('.pg-open');
              if (!d.open || !matchMedia('(max-width:860px) and (prefers-reduced-motion:no-preference)').matches) return;
              e.preventDefault();
              // a second tap mid-slide reopens, as on desktop
              if (d.classList.toggle('closing')) box.animate({ height: [box.offsetHeight + 'px', '0px'] }, { duration: 350, easing: 'ease' }).onfinish = () => { d.open = false; d.classList.remove('closing'); };
              else box.getAnimations().forEach((x) => x.cancel());
            }}>{h}</summary>
            <div className="pg-open">
            <div className="pg-pick">
              {picks.map(([k, v]) => <Fragment key={k}><label><input type="checkbox" onChange={(e) => e.target.checked && e.target.closest('.pg-pick').querySelectorAll('input').forEach((x) => { x.checked = x === e.target; })} />{k}</label><p><strong>{k}</strong><span>{v}</span></p></Fragment>)}
              <label><input type="checkbox" onChange={(e) => e.target.checked && e.target.closest('.pg-pick').querySelectorAll('input').forEach((x) => { x.checked = x === e.target; })} />{IT ? 'Altro' : 'More'}</label>
              <p><strong>{IT ? 'Inviaci una richiesta' : 'Send us an inquiry'}</strong><span>{IT ? 'Raccontaci il tuo locale e cosa vuoi gestire meglio: ti rispondiamo via email.' : 'Tell us about your venue and what you want to run better, and we reply by email.'}</span><a className="nav-cta pg-ask" href={t.contact}>{IT ? 'Invia richiesta' : 'Send inquiry'} <span aria-hidden="true">→</span></a></p>
              <p className="pg-about">{d} {long}</p>
            </div>
            </div>
          </details>
        ))}</div>}
        {b.links && <div className="pg-side r">{b.links.map(([label, to], i) => <Button key={to} label={label} href={pre + to} variant={i ? 'ghost' : 'primary'} size="lg" className={i ? undefined : 'btn-blue'} />)}</div>}
        {b.drop && <div className="pg-how r"><Button label={t.demo.how} href={pre + '/how-we-work/'} variant="primary" size="lg" className="btn-blue" /></div>}
        {b.drop ? null : b.arc ? <Launch items={b.items} label={b.arc} /> : !b.chips && b.items && (
          <ul className={'pg-grid r' + (b.flow ? ' pg-flow' : '') + (b.cards || b.items[0][2] ? ' pg-tags' : '') + (b.cards ? ' pg-cards' : '')}>
            {b.items.map(([h, d, head], i) => head && !b.cards
              ? <li key={h}><span className="tag">{h}</span><h3 className="card-t">{head}</h3><p>{d}</p></li>
              // What we believe: [title, text, label]
              : b.cards ? <li key={h}><span className="tag">{head}</span><h3 className="card-t">{h}</h3><p>{i ? d : <>{d.slice(0, d.lastIndexOf(','))}<span className="wide-only">{d.slice(d.lastIndexOf(','), -1)}</span>.</>}</p></li>
              : <li key={h} className="glass"><h3 className="card-t">{h}</h3><p>{d}</p>{b.art && (i === 1 ? <BillFlow inputs={b.inputs} steps={b.bill} /> : i === 2 ? SERVER
                  : <svg className="pg-art" viewBox="0 0 300 210" aria-hidden="true">{ART[i]}</svg>)}</li>)}
          </ul>
        )}
        {b.demo && (
          <div className="demo r">
            <div><h2>{b.demo.h}</h2><p>{b.demo.p}</p></div>
            <div className="demo-list"><h3>{b.demo.listH}</h3><ul className="demo-points">{b.demo.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="demo-buy">
              <p className="demo-price">{b.demo.price}</p>
              <a className="nav-cta" href={b.demo.href}>{b.demo.cta}<span aria-hidden="true">→</span></a>
              <p className="demo-note">{b.demo.note}</p>
            </div>
          </div>
        )}
        {b.plans && (
          <ul className="offers r">
            {b.plans.map((x) => (
              <li key={x.name} className={'offer' + (x.featured ? ' hi' : '')}>
                <h2 className="plan-n">{x.name}</h2>
                <div className="offer-card">
                <p className="plan-p">{x.price}{x.badge && <span className="plan-badge">{x.badge}</span>}</p>
                <p className="plan-d">{x.desc}</p>
                </div>
                <a className="nav-cta" href={x.href || t.contact}>{x.cta}<span aria-hidden="true">→</span></a>
                <div className="offer-groups">
                  {x.points.map(([g, list]) => (
                    <div key={g} className="offer-group">
                      <h3 className="offer-g">{g}</h3>
                      <ul className="offer-list">{list.map((p) => <li key={p}><span className="yes" aria-hidden="true">✓</span>{p}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
        {b.people && (
          <ul className="people pg-people r">
            <li className="glass"><span className="pname">Ludovico Fallace</span><span className="prole">{t.role}</span><span className="prole ploc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>{IT ? 'Europa' : 'Europe'}</span></li>
            <li className="glass"><span className="pname">Emanuele Solerio</span><span className="prole">{t.role}</span><span className="prole ploc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>{IT ? 'Europa' : 'Europe'}</span></li>
          </ul>
        )}
      </div>
    </section>
  );
}

export default function App() {
  const lang = IT ? 'it' : 'en';
  const t = copy[lang];
  const offer = pages[lang][2].blocks.find((b) => b.demo).demo;
  useReveal(lang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
    if (paid) document.title = `${t.paid.h} \u00b7 ELX Entertainment`;
    else if (demoPage) document.title = `${t.demo.h} \u00b7 ELX Entertainment`;
    else if (policies) document.title = `${t.policies.h} \u00b7 ELX Entertainment`;
    else if (page !== undefined) document.title = `${t.nav[page][1]} \u00b7 ELX Entertainment`;
    if (paid) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.append(m); }
  }, [lang, t]);
  return (
    <Theme theme={neutralTheme} mode="dark">
      <a className="skip" href="#main">{t.skip}</a>
      <Nav lang={lang} t={t} />
      <main id="main">
        {demoPage ? (<>
          <header className="page-top demo-page" id="top">
            <div className="beam" aria-hidden="true" />
            <Glyphs />
            <div className="wrap demo-split">
              <div className="demo-text r">
                <Heading level={1} className="h2 page-h">{t.demo.title}</Heading>
                <p>{t.demo.lead}</p>
                <div className="demo-left">
                <div className="demo-feat">
                  <span className="tag">{t.demo.h}</span>
                  <h2>{offer.listH}</h2>
                  <ul>{offer.points.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div className="demo-back"><Button label={t.demo.back} href={pre + '/pricing/'} variant="primary" size="lg" className="btn-blue" /><Button label={t.demo.how} href={pre + '/how-we-work/'} variant="ghost" size="lg" /></div>
                </div>
              </div>
              <DemoForm t={t.demo} />
            </div>
          </header>
        </>) : paid ? (<>
          <header className="page-top paid-top" id="top">
            <div className="beam" aria-hidden="true" />
            <Glyphs />
            <div className="page-head wrap">
              <Heading level={1} className="h2 page-h r">{t.paid.h}</Heading>
              <Text type="large" color="secondary" as="p" display="block" className="page-lead r">{t.paid.lead}</Text>
            </div>
          </header>
          <section className="menu-page sec pg paid">
            <div className="wrap">
              <ul className="pg-grid pg-tags r">{t.paid.items.map(([h, d, title], i) => <li key={h}><span className="tag">{h}</span><h3 className="card-t">{title}</h3><p>{d}{i === 2 && <> <a className="paid-link" href={pre + '/policies/'}>{t.paid.refund}</a>.</>}</p></li>)}</ul>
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
        </>) : (<div className={'menu-page page-' + page}>
          <header className="page-top" id="top">
            <div className="beam" aria-hidden="true" />
            <Glyphs />
            <div className="page-head wrap">
              <Heading level={1} className="h2 page-h r">{t.nav[page][1]}</Heading>
              {page !== PAGES['/about'] && page !== PAGES['/sectors'] && pages[lang][page].lead && <Text type="large" color="secondary" as="p" display="block" className="page-lead r">{pages[lang][page].lead}</Text>}
            </div>
          </header>
          {/* About: the title stands alone and the description opens the first section */}
          {page === PAGES['/sectors'] && <section className="sec pg sectors-intro"><div className="wrap">
            {pages[lang][page].lead.split(/(?<=\.) /).map((x, i) => <p key={x} className={(i ? 'say-next' : 'say-main') + ' r'}>{i ? x : x.replace(/\.$/, '')}</p>)}
            <ul className="sector-map r">{pages[lang][page].blocks.find((b) => b.drop).items.map(([h], k) => <li key={h}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={SECTOR_ICONS[k]} /></svg>{h}</li>)}</ul>
          </div></section>}
          {page === PAGES['/about'] && <section className="sec pg about-intro"><div className="wrap">
            <div className="about-say r">
              <p className="say-main">{pages[lang][page].lead.split(/(?<=\.) /)[0].replace(/\.$/, '')}</p>
              <ul className="say-pts">
                {(IT ? [['Origine', "Due fondatori con un'idea chiara."], ['Supervisione', 'Gli stessi fondatori supervisionano ogni progetto.'], ['Focus', "I locali dell'intrattenimento e le attività intorno."]]
                  : [['Inception', 'Two founders started it.'], ['Oversight', 'The same two founders oversee every project.'], ['Focus', 'Entertainment venues and the businesses around them.']]
                ).map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
              </ul>
            </div>
            <img className="globe r" src="/globe.jpg" alt="" width="1344" height="756" />
          </div></section>}
          {pages[lang][page].blocks.map((b, i) => <PageBlock key={i} b={b} t={t} />)}
        </div>)}
        {!paid && !demoPage && <Contact t={t} />}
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
