// node worker/test.mjs — no network: sending is faked.
import assert from 'node:assert/strict';
import worker from './index.js';

let mail, fail = false, allow = true;
console.error = () => {};
const env = {TO: 'inbox@example.com', EMAIL: {send: async (m) => { if (fail) throw new Error('down'); mail = m; }}, LIMIT: {limit: async () => ({success: allow})}};
const good = {name: 'Ada', email: 'ada@example.com', phone: '+39 333', company: 'Acme', message: 'Hi', terms: 'on', contact_consent: 'yes'};
const send = async (body, origin = 'https://elxentertainment.com') => {
  mail = undefined;
  const r = await worker.fetch(new Request('https://api.elxentertainment.com/demo', {method: 'POST', headers: {Origin: origin}, body: typeof body === 'string' ? body : JSON.stringify(body)}), env);
  return r.status;
};

assert.equal(await send(good), 200);
assert.equal(mail.replyTo, 'ada@example.com');
assert.match(mail.text, /updates consent: no/);
for (const bad of [{...good, name: ''}, {...good, email: 'x'}, {...good, message: 'a'.repeat(201)}, {...good, contact_consent: undefined}, 'nope', 'null']) {
  assert.equal(await send(bad), 400);
  assert.equal(mail, undefined);
}
assert.equal(await send({...good, _honey: 'x'}), 200);
assert.equal(mail, undefined);
assert.equal(await send(good, 'https://evil.example'), 403);
allow = false; assert.equal(await send(good), 429);
allow = true; fail = true; assert.equal(await send(good), 502);
console.log('worker ok');
