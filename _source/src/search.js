// Home hero search: matches what a visitor types to the solution pages, in the browser, no service.
// Keywords are word stems in English and Italian, so "bookings" and "prenotazioni" both match.
export const KEYWORDS = {
  'mobile-apps': 'app mobile iphone android phone ios telefono cellulare applicazion store',
  'web-platforms': 'platform portal login account saas browser online booking order piattaform portale accesso prenot ordin',
  'custom-software': 'custom bespoke software program tool gestional programm misura',
  'websites': 'website site web page landing seo google online shop book booking sito pagin vetrina negozio prenot',
  'operations-tools': 'staff shift roster order stock inventory task list kitchen operation turni turno personal scorte magazzin compiti ordin liste gestion',
  'integrations-and-apis': 'integrat api connect sync pos till payment calendar stripe collega sincronizz pagament cassa calendari',
  'analytics-and-reporting': 'analytic report dashboard chart number stat sales revenue insight kpi measur grafic numeri vendite incass statistic andament',
  'customer-experience': 'customer guest loyalty reward review reminder message feedback client ospit fedelt premi recension promemoria messagg',
  'automations': 'automat automatic repetit workflow confirm alert notif reminder email ripetitiv conferm avvisi notific',
  'secure-infrastructure': 'secur privacy gdpr encrypt hack protect backup password sicurezz protezion cifra',
  'design-systems': 'design brand logo ui ux style look restyl grafica marchio stile aspetto',
  'support-and-maintenance': 'support maintain maintenance fix bug broken slow update help repair assistenz manutenzion rotto lento aggiorn correzion problem',
  'databases': 'database record data store search archive dati archivio schede anagrafic',
  'data-sharing': 'shar partner supplier location venue export feed condivi fornitor sedi locali',
  'hosting-and-monitoring': 'host hosting server domain uptime monitor cloud down offline dominio monitorag',
  'migrations': 'migrat move transfer import switch replace spreadsheet excel old legacy paper spost trasfer passare vecchi fogli carta',
};

// shown one after another in the empty bar; the first one is what the bar rests on
export const EXAMPLES = {
  en: ["I’m looking for...", 'How do I take bookings online?', 'Can you build an app for my staff?', 'How do I move off spreadsheets?', 'Where can I see my sales?'],
  it: ['Sto cercando...', 'Come prendo prenotazioni online?', "Fate un'app per il mio staff?", 'Come lascio i fogli Excel?', 'Dove vedo le mie vendite?'],
};
// phones: shorter wording, the bar also holds the agents button
export const SHORT = {
  en: [EXAMPLES.en[0], 'Taking bookings online', 'An app for my staff', 'Moving off spreadsheets', EXAMPLES.en[4]],
  it: [EXAMPLES.it[0], 'Prenotazioni online', "Un'app per il mio staff", 'Lasciare i fogli Excel', EXAMPLES.it[4]],
};

const STOP = new Set('the and for our your you are want need like would how can with from that this have get make new some una uno del della dei che per con non sono vorrei voglio devo come posso fare mio mia miei nostro nostra bisogno serve'.split(' '));

const words = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').split(/[^a-z0-9]+/)
  .map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w))
  .filter((w) => w.length > 1 && !STOP.has(w));

// a typed word hits a stem when either one starts the other; short ones must be equal
const hits = (typed, stem) => typed === stem || (stem.length > 3 && typed.startsWith(stem)) || (typed.length > 3 && stem.startsWith(typed));

// docs: [{slug, title, text}] in the visitor's language; returns up to four, best first
export function search(query, docs) {
  const typed = words(query);
  return docs.map((d) => {
    const keys = words(KEYWORDS[d.slug] || ''), title = words(d.title), text = words(d.text);
    const score = typed.reduce((n, t) => n + (keys.some((k) => hits(t, k)) ? 3 : 0) + (title.some((k) => hits(t, k)) ? 3 : 0) + (text.some((k) => hits(t, k)) ? 1 : 0), 0);
    return {...d, score};
  }).filter((d) => d.score >= 3).sort((a, b) => b.score - a.score).slice(0, 4);
}
