import assert from 'node:assert/strict';
import {RATES, estimate, kind, needs, products, models, weeks, ALONE} from '../src/quote.js';
import {solutions} from '../src/solutions.js';
assert.deepEqual(Object.keys(RATES).sort(), solutions.map((s) => s.slug).sort());
for (const [slug, [, ...questions]] of Object.entries(RATES)) {
  // end 0: every answer the cheapest; 1: every answer the dearest
  const pickOne = (q, end) => q[2].reduce((best, o, i) => ((end ? o[2] > q[2][best][2] : o[2] < q[2][best][2]) ? i : best), 0);
  const choose = (q, end) => (q.length !== 6 ? pickOne(q, end) : end ? q[2].map((o, i) => i).filter((i) => !ALONE.includes(q[2][i][0])) : [pickOne(q, 0)]);
  const at = (end) => estimate(slug, questions.map((q) => (kind(q) === 'choice' ? choose(q, end) : kind(q) === 'yn' ? !!end : q[end ? 3 : 2])), questions.map((q) => (q.link && !q.link.one && kind(q) === 'choice' ? Object.fromEntries(q[2].map((o, k) => [k, +!!end])) : +!!end)));
  for (const q of questions) assert(kind(q) === 'choice' ? q[2].every((o) => o[2] >= 0) : kind(q) === 'yn' ? q[2] > 0 : q[2] <= q[4] && q[4] <= q[3], slug);
  assert(at(0).low > 0, slug);
  assert(at(1).low > at(0).low, slug);
}
const site = (v, links) => estimate('websites', [0, '99+', v, 0, [0], false, 1, false], links);
assert.deepEqual(site([1]).parts, estimate('websites', [0, 99, [1], 0, [0], false, 1, false]).parts);
// "99+" equals 99, and "not sure" prices the usual number
assert.equal(estimate('websites', [0, 'unsure']).parts[2], 5 * 50);
// booking online asks about the system: building it and connecting it are separate lines
assert.equal(needs(RATES.websites[3], [0]), 0);
assert.deepEqual(site([1], [, , {1: 0}]).parts.slice(-2), [0, 100]);
assert.equal(needs(RATES.websites[3], [2, 3]), 2);
// each selected system is priced by its own answer
assert.deepEqual(site([2], [, , {2: 1}]).parts.slice(-2), [900, 0]);
assert.deepEqual(site([2], [, , {2: 0}]).parts.slice(-2), [0, 270]);
assert.deepEqual(site([2, 3], [, , {2: 0, 3: 1}]).parts.slice(-2), [900, 270]);
assert.deepEqual(site([0], [, , {2: 1}]).parts.slice(-2), [0, 0]);
// two platforms cost the extra once
const phones = (v) => estimate('mobile-apps', [v]).parts[1];
assert.equal(phones([0]), 0);
assert.equal(phones([0, 1]), 2500);
assert.deepEqual(products('websites', [0, '99+', [2, 3], 0, [0], false, 1, false], [, , {2: 1, 3: 0}]), {build: ['Type: Landing page / Funnel', 'Booking system'], connect: ['Online shop']});
assert.deepEqual(products('custom-software', [[0], [0], '1', [0], true]).build, ['Scope: Bookings', 'Used on: Computer', 'Reports and charts']);
assert.deepEqual(products('databases', [[0], [1]]).build, ['Records: Customers']);
// every product that can be asked about has a name in the summary
for (const [slug, [, ...qs]] of Object.entries(RATES)) qs.forEach((q) => { if (q.link && (q.link.one || kind(q) !== 'choice')) assert(q.link.as?.length >= 2, slug); });
// managed costs less to start and has a fee; owning has none
assert.deepEqual(models(10000), {own: {start: 10000}, managed: {start: 6500, fee: 280}});
for (const p of [200, 1200, 40000]) assert(models(p).managed.start >= p * 0.6 && models(p).managed.start <= p * 0.75 && models(p).managed.fee > 0, String(p));
// the real sale the websites rates are built on
assert.deepEqual(models(estimate('websites', [0, '1', [1], 0, [0], true, '1', true], [, , {1: 0}]).low).managed, {start: 600, fee: 70});
// the shop size counts only when the site sells
assert.equal(estimate('websites', [0, '1', [1], 3]).parts[4], 0);
assert.equal(estimate('websites', [1, '1', [1], 3]).parts[4], 1000);
assert.equal(estimate('websites', [0, '1', [3], 3]).parts[4], 1000);
assert.deepEqual(weeks(10000), [5, 7]);
assert.deepEqual(weeks(1000), [1, 2]);
assert.deepEqual(weeks(160000), [20, 26]);
// ranges: each one starts right after the one before ends, and "more than" starts at the last end
const ranged = new Set();
for (const [slug, [, ...qs]] of Object.entries(RATES)) for (const q of qs.filter((x) => kind(x) === 'choice' && x.length !== 6)) for (const l of [0, 1]) {
  let end;
  for (const o of q[2]) {
    const n = (o[l].replace(/[.,](?=\d{3})/g, '').match(/\d+/g) || []).map(Number);
    assert(!o[l].includes('+'), `${slug} ${o[l]}`);
    if (!n.length || q[0] === 'Response') continue;
    const over = /^(More than|Oltre|Più di)/.test(o[l]), orMore = /(or more|o più)$/.test(o[l]);
    if (end !== undefined) assert.equal(n[0], over ? end : end + 1, `${slug} ${q[0]} ${o[l]}`);
    end = over || orMore ? undefined : n.at(-1); ranged.add(q[0]);
  }
}
assert(ranged.size >= 7, [...ranged].join());
console.log('quote ok');
