import {useEffect, useMemo, useState} from 'react';
import {search, EXAMPLES} from './search.js';
import {solutions} from './solutions.js';
import {MAIL} from './i18n.js';
import './search.css';
import {clean} from './clean.js';

// one placeholder line, split so the words leave one after another
const Hint = ({text, ...rest}) => <span {...rest}>{text.split(' ').map((w, i) => <i key={i} style={{'--i': i}}>{w + ' '}</i>)}</span>;

// the home hero search: typing shows the matching solution pages; no match offers an email with the question
export default function Search({it, titles}) {
  const [q, setQ] = useState('');
  const lang = it ? 'it' : 'en';
  const [focus, setFocus] = useState(false);
  const [n, setN] = useState(0); // which example is showing
  const examples = EXAMPLES[lang];
  const idle = !focus && !q;
  useEffect(() => {
    if (!idle || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => setN((i) => i + 1), n % examples.length ? 1900 : 2700);
    return () => clearTimeout(id);
  }, [idle, n, examples]);
  const docs = useMemo(() => solutions.map((s, i) => ({slug: s.slug, title: titles[i], lead: s[lang][0], text: [s[lang][0], ...s[lang][1].flat()].join(' ')})), [lang, titles]);
  const found = search(q, docs);
  const asked = q.trim().length > 2;
  const pre = it ? '/it' : '';
  const ask = `mailto:${MAIL}?subject=${encodeURIComponent(it ? 'Nuovo progetto' : 'New project')}&body=${encodeURIComponent(q.trim())}`;
  const send = (e) => {
    e.preventDefault();
    if (found.length) location.assign(`${pre}/solutions/${found[0].slug}/`);
    else if (asked) location.href = ask;
  };
  return (
    <div className={'search r' + (idle ? '' : ' active')}>
      <form role="search" className="search-bar" onSubmit={send}>
        <label>
          <span className="search-slot" aria-hidden="true">
            <canvas className="search-blob" width="112" height="112" />
            <svg className="search-icon" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
          </span>
          <span className="search-field">
            <input type="search" value={q} maxLength={100} onChange={(e) => setQ(clean(e.target.value))} onFocus={() => { setFocus(true); setN(0); }} onBlur={() => setFocus(false)} aria-label={examples[0]} autoComplete="off" enterKeyHint="search" />
            {!q && <span className="search-hints" aria-hidden="true">
              {n > 0 && <Hint key={n - 1} className="out" text={examples[(n - 1) % examples.length]} />}
              <Hint key={n} className={n ? 'in' : ''} text={examples[n % examples.length]} />
            </span>}
          </span>
        </label>
        {q && <button type="submit" aria-label={it ? 'Cerca' : 'Search'}><span aria-hidden="true">→</span></button>}
      </form>
      <div aria-live="polite">
        {asked && <ul className="search-results">
          {found.map((d) => <li key={d.slug}><a href={`${pre}/solutions/${d.slug}/`}><strong>{d.title}</strong><span>{d.lead}</span></a></li>)}
          {!found.length && <li><a href={ask}><strong>{it ? 'Scrivici la tua richiesta' : 'Send us your question'}</strong><span>{it ? 'Nessuna pagina corrisponde. Ti rispondiamo via email.' : 'No page matches that. We reply by email.'}</span></a></li>}
        </ul>}
      </div>
    </div>
  );
}
