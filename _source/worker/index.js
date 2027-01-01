// Receives the free demo form (/demo) and the estimator enquiry (/quote) and emails them with Cloudflare's own sending: free to a verified destination address.
// Secret: TO, that address (set with wrangler, so it stays out of the public repo).
const SITE = 'https://elxentertainment.com';
const FROM = {email: 'demo@elxentertainment.com', name: 'ELX website'};
const LIMITS = {name: 50, email: 50, phone: 25, company: 100, message: 200};
const QUOTE_LIMITS = {name: 50, email: 50, title: 100, message: 4000}; // plus an optional phone
const GAP_MS = 10_000; // one send every 10 seconds per IP
const PER_DAY = 10; // sends per IP per day (UTC)

// One per IP: counts its sends, and erases itself after the day so no address is kept.
export class Gate {
  constructor(ctx) { this.storage = ctx.storage; }

  async fetch() {
    const now = Date.now();
    const day = new Date(now).toISOString().slice(0, 10);
    const s = await this.storage.get('s');
    const count = s?.day === day ? s.count : 0;
    if (now - (s?.last ?? 0) < GAP_MS || count >= PER_DAY) return new Response(null, {status: 429});
    await this.storage.put('s', {day, count: count + 1, last: now});
    await this.storage.setAlarm(Date.parse(day) + 86_400_000 + GAP_MS);
    return new Response(null);
  }

  async alarm() { await this.storage.deleteAll(); }
}

export default {
  async fetch(request, env) {
    const reply = (status, success) => new Response(JSON.stringify({success}), {
      status, headers: {'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE},
    });
    const path = new URL(request.url).pathname, quote = path === '/quote';
    if (!quote && path !== '/demo') return reply(404, false);
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: {
      'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type',
    }});
    if (request.method !== 'POST' || request.headers.get('Origin') !== SITE) return reply(403, false);
    const raw = await request.text();
    if (raw.length > (quote ? 10000 : 4000)) return reply(413, false);
    let data;
    try { data = JSON.parse(raw); } catch { return reply(400, false); }
    if (data?._honey) return reply(200, true); // bot: pretend it worked

    const v = {};
    for (const [k, max] of Object.entries(quote ? QUOTE_LIMITS : LIMITS)) {
      const s = typeof data?.[k] === 'string' ? data[k].trim() : '';
      if (!s || s.length > max) return reply(400, false);
      v[k] = s;
    }
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(v.email)) return reply(400, false);
    if (!quote && (data.terms !== 'on' || data.contact_consent !== 'yes')) return reply(400, false);
    if (quote) {
      const phone = data.phone ?? '';
      if (typeof phone !== 'string' || phone.length > 25) return reply(400, false);
      v.phone = phone.trim();
    }

    // Origin can be forged outside a browser, so these limits are what protect the inbox.
    const gate = env.GATE.get(env.GATE.idFromName(request.headers.get('CF-Connecting-IP') || 'unknown'));
    if (!(await gate.fetch('https://gate/')).ok) return reply(429, false);

    const to = String(env.TO ?? '').trim();
    try {
      await env.EMAIL.send({
        from: FROM, to, replyTo: v.email, subject: quote ? `Quote: ${v.title.replace(/[\r\n]+/g, ' ')}` : 'Demo Request',
        text: quote ? [v.message, `Email: ${v.email}`, `Name: ${v.name}`, ...(v.phone ? [`Phone: ${v.phone}`] : []), `received: ${new Date().toISOString()}`].join('\n') : [...Object.keys(LIMITS).map((k) => `${k}: ${v[k]}`), 'terms accepted: yes', 'contact consent: yes',
          `updates consent: ${data.updates_consent === 'yes' ? 'yes' : 'no'}`, `received: ${new Date().toISOString()}`].join('\n'),
      });
    } catch (e) {
      console.error('send failed', e.code, e.message, 'TO:', !to ? 'missing' : /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(to) ? 'well formed' : 'not an email address');
      return reply(502, false);
    }
    return reply(200, true);
  },
};
