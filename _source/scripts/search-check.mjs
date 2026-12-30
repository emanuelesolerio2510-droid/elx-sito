// node scripts/search-check.mjs
import assert from 'node:assert';
import {search, KEYWORDS, EXAMPLES} from '../src/search.js';
import {solutions} from '../src/solutions.js';
import {copy} from '../src/i18n.js';

assert.deepEqual(Object.keys(KEYWORDS).sort(), solutions.map((s) => s.slug).sort());
const docs = (lang) => solutions.map((s, i) => ({slug: s.slug, title: copy[lang].ticker[i], text: [s[lang][0], ...s[lang][1].flat()].join(' ')}));
const has = (lang, q, slug, place = 3) => {
  const got = search(q, docs(lang)).map((d) => d.slug);
  assert(got.slice(0, place).includes(slug), `${q}: wanted ${slug}, got ${got}`);
};
has('en', 'I want to take bookings online', 'websites');
has('en', 'an app for my staff', 'mobile-apps');
has('en', 'move from spreadsheets', 'migrations', 1);
has('en', 'my app is slow', 'support-and-maintenance');
has('en', 'send reminders to customers', 'customer-experience', 2);
has('en', 'see my sales numbers', 'analytics-and-reporting', 1);
has('en', 'mobi', 'mobile-apps', 1);
has('it', "vorrei un'app per il mio ristorante", 'mobile-apps', 1);
has('it', 'gestire i turni del personale', 'operations-tools', 1);
has('it', 'prenotazioni dal sito', 'websites');
for (const q of ['', 'a', 'qzxv', 'the and for']) assert.equal(search(q, docs('en')).length, 0, q);
// every example the bar suggests must find a page
for (const lang of ['en', 'it']) for (const q of EXAMPLES[lang].slice(1)) assert(search(q, docs(lang)).length, q);
console.log('search ok');
