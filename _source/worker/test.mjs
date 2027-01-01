// node worker/test.mjs — no network: sending is faked.
import assert from 'node:assert/strict';
import worker, {Gate} from './index.js';

let mail, fail = false, allow = true;
let now = Date.parse('2026-01-01T12:00:00Z');
Date.now = () => now;
console.error = () => {};
const env = {TO: 'inbox@example.com', EMAIL: {send: async (m) => { if (fail) throw new Error('down'); mail = m; }}, GATE: {idFromName: (ip) => ip, get: () => ({fetch: async () => new Response(null, {status: allow ? 200 : 429})})}};
const good = {name: 'Ada', email: 'ada@example.com', phone: '+39 333', company: 'Acme', message: 'Hi', terms: 'on', contact_consent: 'yes'};
const send = async (body, origin = 'https://elxentertainment.com', path = '/demo') => {
  mail = undefined;
  const r = await worker.fetch(new Request('https://api.elxentertainment.com' + path, {method: 'POST', headers: {Origin: origin}, body: typeof body === 'string' ? body : JSON.stringify(body)}), env);
  return r.status;
};

assert.equal(await send(good), 200);
assert.equal(mail.replyTo, 'ada@example.com');
assert.match(mail.text, /updates consent: no/);
for (const bad of [{...good, name: ''}, {...good, email: 'x'}, {...good, message: 'a'.repeat(201)}, {...good, contact_consent: undefined}, 'nope', 'null']) {
  assert.equal(await send(bad), 400);
  assert.equal(mail, undefined);
}
const q = {name: 'Ada', email: 'ada@example.com', title: 'Websites', message: 'Type: E-commerce'};
const ask = (b) => send(b, undefined, '/quote');
assert.equal(await ask(q), 200);
assert.deepEqual([mail.subject, mail.replyTo], ['Quote: Websites', 'ada@example.com']);
assert.match(mail.text, /E-commerce/);
for (const bad of [{...q, email: ''}, {...q, name: ''}, {...q, message: 'a'.repeat(4001)}, {...q, phone: 5}]) {
  assert.equal(await ask(bad), 400);
  assert.equal(mail, undefined);
}
assert.equal(await send(good, undefined, '/other'), 404);
assert.equal(await send({...good, _honey: 'x'}), 200);
assert.equal(mail, undefined);
assert.equal(await send(good, 'https://evil.example'), 403);
allow = false; assert.equal(await send(good), 429);
allow = true; fail = true; assert.equal(await send(good), 502);
// the real limits, on an in-memory store
const store = new Map();
const gate = new Gate({storage: {get: async (k) => store.get(k), put: async (k, v) => store.set(k, v), setAlarm: async () => {}, deleteAll: async () => store.clear()}});
const take = async (after) => { now += after; return (await gate.fetch()).status; };
assert.equal(await take(0), 200);
assert.equal(await take(9_999), 429);
assert.equal(await take(1), 200);
for (let i = 2; i < 10; i++) assert.equal(await take(10_000), 200);
assert.equal(await take(10_000), 429); // 11th of the day
assert.equal(await take(86_400_000), 200); // next day
await gate.alarm();
assert.equal(store.size, 0);
console.log('worker ok');
