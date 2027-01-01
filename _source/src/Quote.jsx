import {Fragment, useState} from 'react';
import {RATES, MONTHLY, estimate, kind, needs, items, products, models, weeks, ALONE, LINK, shown} from './quote.js';
import {MAIL} from './i18n.js';
import './quote.css';
import {clean} from './clean.js';

const COLORS = ['#2f6fed', '#7cc4ff', '#b794ff', '#34d27b', '#ffc45c', '#ff7a9c'];

// one question per step, then the estimate
// the result is taller than a question: show it from the top, focus included. Outside the component so it runs once
const showResult = (box) => {
  if (!box) return;
  box.querySelector('p[tabindex]').focus({preventScroll: true});
  box.scrollIntoView({block: 'start'});
};

// focusing a text field on a touch screen opens the keyboard over the question, so only do it with a mouse
const keys = () => typeof matchMedia === 'function' && matchMedia('(pointer:fine)').matches;

export default function Quote({slug, it, title}) {
  const [, ...questions] = RATES[slug];
  const usual = () => questions.map((s) => (kind(s) === 'number' ? String(s[4]) : undefined));
  const [values, setValues] = useState(usual);
  const [links, setLinks] = useState([]);
  const [who, setWho] = useState({name: '', email: '', phone: ''});
  const [sent, setSent] = useState('idle'); // idle, sending, sent, failed
  const [budget, setBudget] = useState(''); // euro, typed by the visitor; may stay empty
  const [step, setStep] = useState(0);
  const [moved, setMoved] = useState(false); // take focus only after the visitor has pressed something
  const L = (en, itx) => (it ? itx : en);
  const q = questions[step], type = q && kind(q), name = q && q[{choice: 3, number: 6, yn: 0}[type] + (it ? 1 : 0)], v = values[step];
  const multi = type === 'choice' && q.length === 6;
  // several products behind one question: each option gets its own "have it / build it" row
  const rows = type === 'choice' && q.link && !q.link.one;
  const linkable = (k) => items(q, [k]).length > 0;
  const need = q ? needs(q, v) : 0, link = links[step];
  const valid = (type !== 'number' ? v !== undefined && v.length !== 0 : q && (v === 'unsure' || v === `${q[3]}+` || (/^\d+$/.test(v ?? '') && +v >= (q.floor ?? q[2])))) && (!need || (rows ? items(q, v).every((k) => link?.[k] !== undefined) : link !== undefined));
  const setLink = (x) => setLinks((a) => Object.assign([...a], {[step]: x}));
  const set = (x) => setValues((a) => Object.assign([...a], {[step]: x}, q.pages && {[step + 1]: q.pages[x]}));
  // anything above the top number reads "99+"
  const show = (n) => (n > q[3] ? `${q[3]}+` : String(n));
  const bump = (d) => set(show(Math.max(q.floor ?? q[2], v === '' || v === 'unsure' ? q[4] : v === `${q[3]}+` ? q[3] + (d > 0) : +v + d)));
  const typed = (text) => { const n = text.replace(/\D/g, ''); set(text === `${q[3]}+` || !n ? n && text : show(+n)); };
  const tick = (k) => {
    const on = v || [], alone = (i) => ALONE.includes(q[2][i][0]);
    set(on.includes(k) ? on.filter((i) => i !== k) : alone(k) ? [k] : [...on.filter((i) => !alone(i)), k].sort());
  };
  // pressing the chosen answer again drops the item
  const choose = (k, j) => {
    const on = v?.includes(k) && link?.[k] === j;
    set(on ? v.filter((i) => i !== k) : [...(v || []).filter((i) => i !== k && !ALONE.includes(q[2][i][0])), k].sort());
    setLink({...link, [k]: on ? undefined : j});
  };
  const go = (n) => { const d = n > step ? 1 : -1; while (questions[n] && !shown(questions[n], values)) n += d; setMoved(true); setSent('idle'); setStep(n); };
  // the questions this visitor is asked, by their place in the list; the budget comes after the last
  const asked = questions.map((_, i) => i).filter((i) => shown(questions[i], values));
  const next = (e) => { e.preventDefault(); if (valid) go(step + 1); };
  const head = <h2 className="quote-h">{L('Get an estimate', 'Ottieni una stima')}</h2>;
  // the window frame of the web platforms drawing: three dots and the address
  const bar = <div className="quote-chrome" aria-hidden="true"><i /><i /><i /><span>{L('app.yourbusiness.com', 'app.tuaazienda.it')}</span></div>;
  const at = step < questions.length ? asked.indexOf(step) + 1 : asked.length + 1;
  const count = L(`Question ${at} of ${asked.length + 1}`, `Domanda ${at} di ${asked.length + 1}`);
  const month = L(' a month', ' al mese'), per = MONTHLY.includes(slug) ? month : '';
  // by hand, so every browser prints the same string
  // rates are in euro; English shows dollars at the pricing page's own ratio (€290 = $310), rounded to 10
  const local = (n) => (it ? n : Math.round(n * 310 / 290 / 10) * 10);
  const fmt = (n) => (it ? '€' : '$') + String(n).replace(/\B(?=(\d{3})+$)/g, it ? '.' : ',');
  const eur = (n) => fmt(local(n));

  const dots = <div className="quote-steps" aria-hidden="true">{[...asked, questions.length].map((i) => <i key={i} className={i < step ? 'done' : i === step ? 'now' : undefined} />)}</div>;

  if (q) return (
    <section className="quote wrap" id="estimate">
      {head}
      <div className="quote-box">{bar}<form className="quote-step" onSubmit={next}>
        <div className="quote-top">
          <p className="quote-count">{count}</p>
          {dots}
        </div>
        <fieldset key={step}>
          <legend id="quote-q">{name}</legend>
          {rows ? <div className="quote-rows">
            <p>{L('For each one you need: do you have it, or should we build it?', 'Per ognuno che ti serve: ce l’hai già o lo creiamo noi?')}</p>
            {q[2].map((o, k) => linkable(k) && <div key={o[0]} className={'quote-row' + (v?.includes(k) ? ' on' : '')} role="group" aria-label={o[it ? 1 : 0]}><span>{o[it ? 1 : 0]}</span>
              {LINK.map((a, j) => <label key={a[0]}><input type="checkbox" checked={!!v?.includes(k) && link?.[k] === j} onChange={() => choose(k, j)} />{a[it ? 1 : 0]}</label>)}</div>)}
            <div className="quote-extra">{q[2].map((o, k) => !linkable(k) && <label key={o[0]}><input type="checkbox" checked={!!v?.includes(k)} onChange={() => tick(k)} />{o[it ? 1 : 0]}</label>)}</div>
          </div> : type === 'choice' ? <div className={'quote-choice' + (q[2].length > 4 ? ' wide' : '')}>{q[2].map((o, k) =>
            <label key={o[0]}><input type={multi ? 'checkbox' : 'radio'} name="choice" checked={multi ? !!v?.includes(k) : v === k} onChange={() => (multi ? tick(k) : set(k))} autoFocus={moved && k === 0} />{o[it ? 1 : 0]}</label>)}</div>
            : type === 'yn' ? <div className="quote-yn">{[[true, L('Yes', 'Sì')], [false, 'No']].map(([x, t]) =>
            <label key={t}><input type="radio" name="yn" checked={v === x} onChange={() => set(x)} autoFocus={moved && x && v !== false} />
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={x ? 'm5 12.5 4.5 4.5L19 7.5' : 'M7 7l10 10M17 7 7 17'} /></svg>{t}</label>)}</div>
            : <><div className="quote-stepper">
                <button type="button" onClick={() => bump(-1)} disabled={parseInt(v, 10) <= (q.floor ?? q[2])} aria-label={L('One less', 'Uno in meno')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg></button>
                <input className="quote-num" type="text" inputMode="numeric" value={v === 'unsure' ? '' : v} onChange={(e) => typed(e.target.value)}
                  onKeyDown={(e) => { const d = {ArrowUp: 1, ArrowDown: -1}[e.key]; if (d) { e.preventDefault(); bump(d); } }} aria-labelledby="quote-q" autoFocus={moved && keys()} />
                <button type="button" onClick={() => bump(1)} disabled={v === `${q[3]}+`} aria-label={L('One more', 'Uno in più')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg></button>
              </div>
              <div className="quote-extra"><label><input type="checkbox" checked={v === 'unsure'} onChange={() => set(v === 'unsure' ? String(q[4]) : 'unsure')} />{L('Not sure', 'Non so')}</label></div></>}
          {/* its space is kept while hidden, so the window does not grow when it appears */}
          {q.link && !rows && <div className={'quote-link' + (need ? '' : ' off')}><p id="quote-l">{q.link.ask[it ? 1 : 0]}</p>
            <div className="quote-extra" role="radiogroup" aria-labelledby="quote-l">{LINK.map((o, j) => <label key={o[0]}><input type="radio" name="link" checked={link === j} onChange={() => setLink(j)} />{o[it ? 1 : 0]}</label>)}</div></div>}
        </fieldset>
        <div className="quote-nav">
          {step > 0 && <button type="button" className="quote-back" onClick={() => go(step - 1)}>{L('Back', 'Indietro')}</button>}
          <button type="submit" className="quote-send" disabled={!valid}>{L('Next', 'Avanti')}</button>
        </div>
      </form></div>
    </section>
  );

  if (step === questions.length) return (
    <section className="quote wrap" id="estimate">
      {head}
      <div className="quote-box">{bar}<form className="quote-step" onSubmit={(e) => { e.preventDefault(); go(step + 1); }}>
        <div className="quote-top"><p className="quote-count">{count}</p>{dots}</div>
        <fieldset>
          <legend id="quote-q">{per ? L('What monthly budget do you have in mind?', 'Che budget mensile hai in mente?') : L('What budget do you have in mind?', 'Che budget hai in mente?')}</legend>
          <label className="quote-budget"><span aria-hidden="true">{it ? '€' : '$'}</span><input className="quote-num" type="text" inputMode="numeric" maxLength={7} value={budget} aria-labelledby="quote-q" autoFocus={moved && keys()}
            onChange={(e) => setBudget(e.target.value.replace(/\D/g, ''))} /></label>
        </fieldset>
        <div className="quote-nav">
          <button type="button" className="quote-back" onClick={() => go(step - 1)}>{L('Back', 'Indietro')}</button>
          <button type="submit" className="quote-send">{L('See estimate', 'Vedi la stima')}</button>
        </div>
      </form></div>
    </section>
  );

  const {parts, low} = estimate(slug, values, links);
  const names = [L('Starting point', 'Base'), ...questions.map((s) => (kind(s) === 'yn' && s[3] ? s[it ? 4 : 3] : s[it ? 1 : 0])), L('Custom software', 'Software su misura'), L('Integration with existing software', 'Integrazione con software esistente')];
  // biggest share first, in the bar and in its legend
  const shares = parts.map((n, i) => ({n, name: names[i]})).filter((s, i) => i > 0 && s.n > 0).sort((a, b) => b.n - a.n); // 0 is the starting price, not shown
  const total = shares.reduce((a, s) => a + s.n, 0);
  // rounded on the running sum, so the percentages always add up to 100
  const upTo = (i) => Math.round(shares.slice(0, i).reduce((a, s) => a + s.n, 0) / total * 100);
  const given = (s, i) => (kind(s) === 'choice' ? [values[i]].flat().map((k) => s[2][k][it ? 1 : 0]).join(', ') : kind(s) === 'yn' ? (values[i] ? L('Yes', 'Sì') : 'No') : values[i] === 'unsure' ? L('Not sure', 'Non so') : values[i] === `${s[3]}+` ? L(`More than ${s[3]}`, `Più di ${s[3]}`) : values[i]);
  const picked = (j) => LINK[j]?.[it ? 1 : 0];
  const answer = (s, i) => {
    if (!needs(s, values[i])) return given(s, i);
    if (s.link.one || kind(s) !== 'choice') return `${given(s, i)} (${picked(links[i])})`;
    const need = items(s, values[i]);
    return values[i].map((k) => s[2][k][it ? 1 : 0] + (need.includes(k) ? ` (${picked(links[i][k])})` : '')).join(', ');
  };
  const {build, connect} = products(slug, values, links, it);
  const todo = [[MONTHLY.includes(slug) ? L('Included', 'Incluso') : L('To build', 'Da creare'), build], [L('To integrate', 'Da integrare'), connect]].filter(([, list]) => list.length);
  const licensed = !MONTHLY.includes(slug), offer = licensed && models(low);
  const time = weeks(low), when = L(`Indicative delivery time: ${time[0]} to ${time[1]} weeks`, `Tempo di consegna indicativo: da ${time[0]} a ${time[1]} settimane`);
  const MODELS = [
    ['own', L('Full code ownership', 'Proprietà completa del codice'), [L('Unlimited use of the product', 'Uso illimitato del prodotto'), L('The full source code', 'Tutto il codice sorgente'), L('Agreed rights to the custom code once paid in full', 'Diritti concordati sul codice su misura a saldo avvenuto'), L('Host and maintain it wherever you like', 'Lo ospiti e lo mantieni dove vuoi'), L('No required ELX licence fee', 'Nessun canone di licenza ELX obbligatorio')]],
    ['managed', L('Complete product access', 'Accesso completo al prodotto'), [L('Unlimited use of the product', 'Uso illimitato del prodotto'), L('ELX runs the hosting and infrastructure', 'Hosting e infrastruttura gestiti da ELX'), L('Updates, maintenance and support in the agreed scope', 'Aggiornamenti, manutenzione e assistenza nei limiti concordati'), L('Licence paid monthly or yearly', 'Canone mensile o annuale')]],
  ];
  const cost = licensed
    ? [...MODELS.map(([k, label]) => `${label}: ${L('From', 'Da')} ${eur(offer[k].start)}${offer[k].fee ? ` + ${L('from', 'da')} ${eur(offer[k].fee)}${month}` : ''}`), when]
    : [`${L('Estimate shown', 'Stima mostrata')}: ${L('From', 'Da')} ${eur(low)}${per}`];
  // what the typed budget covers; over it, the smallest parts that could wait to close the gap
  const max = +budget, price = local(low), all = parts.reduce((a, n) => a + n, 0);
  const later = [];
  for (let i = shares.length - 1, gap = price - max; i >= 0 && gap > 0; i--) { later.push(shares[i].name); gap -= price * shares[i].n / all; if (gap > 0 && i === 0) later.length = 0; }
  const fit = !max ? '' : max >= price ? L(`This fits your budget of ${fmt(max)}${per}.`, `Rientra nel tuo budget di ${fmt(max)}${per}.`)
    : licensed && max >= local(offer.managed.start) ? L(`Your budget of ${fmt(max)} covers Complete product access.`, `Il tuo budget di ${fmt(max)} copre l’Accesso completo al prodotto.`)
    : L(`This is ${fmt(price - max)}${per} above your budget of ${fmt(max)}.`, `Supera di ${fmt(price - max)}${per} il tuo budget di ${fmt(max)}.`)
      + (later.length ? ' ' + L('Could wait for a second phase: ', 'Può aspettare una seconda fase: ') + later.join(', ') + '.' : '');
  const field = (key, label, type, auto) => <label><span>{label}{key !== 'phone' && !who[key].trim() && <b className="quote-req" aria-hidden="true"> *</b>}</span><input type={type} autoComplete={auto} required={key !== 'phone'} value={who[key]} maxLength={key === 'phone' ? 25 : 50} onChange={(e) => setWho({...who, [key]: key === 'name' ? clean(e.target.value) : key === 'email' ? e.target.value.replace(/\s/g, '') : e.target.value.replace(/[^\d+ ]/g, '')})} /></label>;
  const body = [title, ...asked.map((i) => `${names[i + 1]}: ${answer(questions[i], i)}`), ...todo.map(([h, list]) => `${h}: ${list.join(', ')}`), ...cost, ...(max ? [`${L('Budget', 'Budget')}: ${fmt(max)}${per}`] : [])].join('\n');
  const ready = who.name.trim() && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(who.email.trim());
  // the same Worker as the demo form emails it to us
  const send = async () => {
    setSent('sending');
    try {
      const r = await fetch('https://api.elxentertainment.com/quote', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({...who, title, message: body.slice(0, 4000)}), signal: AbortSignal.timeout(20000)});
      if (!r.ok || String((await r.json()).success) !== 'true') throw new Error();
      setSent('sent');
    } catch { setSent('failed'); }
  };
  return (
    <section className="quote wrap" id="estimate">
      {head}
      <div className="quote-box result" ref={showResult}>{bar}<div className="quote-out">
        <p tabIndex={-1}>{L('Prices and deliverables displayed are subject to customization and represent an estimate', 'Prezzi e contenuti mostrati sono personalizzabili e rappresentano una stima')}</p>
        {licensed ? <><div className="quote-models">{MODELS.map(([k, label, points]) => <Fragment key={k}>
          <section className={k}>
            <h3 className="plan-n">{label}</h3>
            <span className="plan-p">{L('From', 'Da')} {eur(offer[k].start)}</span>
            <small className="plan-note">{offer[k].fee ? `+ ${L('from', 'da')} ${eur(offer[k].fee)}${month}` : L('paid once', 'pagamento unico')}</small>
            <h4 className="offer-g">{L('What you get', 'Cosa ottieni')}</h4>
            <ul className="offer-list">{points.map((p) => <li key={p}><span className="yes" aria-hidden="true">✓</span>{p}</li>)}</ul></section>
          {/* the same service under both: extra when you own the code, part of the licence otherwise */}
          <p className={'quote-addon ' + k}><em>{k === 'own' ? L('Optional', 'Facoltativo') : L('Included', 'Incluso')}</em><b className="plan-n">Private Management</b>{L('We host, maintain and support it for you.', 'Hosting, manutenzione e assistenza li gestiamo noi.')}</p>
        </Fragment>)}</div>
          </>
          : <p className="quote-price" role="status">{L('From', 'Da')} {eur(low)}<small>{per}</small></p>}
        {/* beside the price cards on a wide screen */}
        <div className="quote-side">
        {licensed && <p role="status">{when}</p>}
        {shares.length > 0 && <p className="quote-seg">{L('Price segments', 'Voci di prezzo')}</p>}
        <div className="quote-bar" aria-hidden="true">{shares.map((s, i) => <i key={s.name} style={{flexGrow: s.n / total, background: COLORS[i % COLORS.length]}} />)}</div>
        <ul>{shares.map((s, i) => <li key={s.name}><i style={{background: COLORS[i % COLORS.length]}} />{s.name} <b>{upTo(i + 1) - upTo(i)}%</b></li>)}</ul>
        {todo.length > 0 && <div className="quote-todo">{todo.map(([h, list]) => <section key={h}><h3>{h}</h3><ul>{list.map((x) => <li key={x}>{x}</li>)}</ul></section>)}</div>}
        {fit && <p className="quote-fit" role="status">{fit}</p>}
        <div className="quote-who">{field('name', L('Your name', 'Il tuo nome'), 'text', 'name')}{field('phone', L('Phone (optional)', 'Telefono (facoltativo)'), 'tel', 'tel')}{field('email', 'Email', 'email', 'email')}<p className="quote-privacy">{L('How we use your details: ', 'Come usiamo i tuoi dati: ')}<a href={(it ? '/it' : '') + '/policies/'} target="_blank" rel="noreferrer">{L('privacy notice', 'informativa privacy')}</a></p></div>
        </div>
        <div className="quote-nav">
          <button type="button" className="quote-back" onClick={() => go(questions.length)}>{L('Back', 'Indietro')}</button>
          <button type="button" className="quote-back" onClick={() => { setValues(usual()); setLinks([]); setBudget(''); go(0); }}>{L('Start over', 'Ricomincia')}</button>
          <button type="button" className="quote-send go" onClick={send} disabled={!ready || sent === 'sending' || sent === 'sent'}>
            {sent === 'sending' ? L('Sending…', 'Invio in corso…') : sent === 'sent' ? L('Sent!', 'Inviata!') : <>{L('Request your custom quote', 'Richiedi il tuo preventivo')}<span aria-hidden="true">→</span></>}</button>
          <p className="quote-status" role="status">{sent === 'sent' ? L('Request sent. We will reply by email.', 'Richiesta inviata. Ti risponderemo via email.') : sent === 'failed' ? L(`Sending failed. Write to us at ${MAIL}.`, `Invio non riuscito. Scrivici a ${MAIL}.`) : ''}</p>
        </div>
      </div></div>
    </section>
  );
}
