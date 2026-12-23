// Receives the free demo form and emails it with Cloudflare's own sending: free to a verified destination address.
// Secret: TO, that address (set with wrangler, so it stays out of the public repo).
const SITE = 'https://elxentertainment.com';
const FROM = {email: 'demo@elxentertainment.com', name: 'ELX website'};
const LIMITS = {name: 50, email: 50, phone: 25, company: 100, message: 200};

export default {
  async fetch(request, env) {
    const reply = (status, success) => new Response(JSON.stringify({success}), {
      status, headers: {'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE},
    });
    if (new URL(request.url).pathname !== '/demo') return reply(404, false);
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: {
      'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type',
    }});
    if (request.method !== 'POST' || request.headers.get('Origin') !== SITE) return reply(403, false);
    // Origin can be forged outside a browser, so the rate limit is what protects the inbox.
    if (!(await env.LIMIT.limit({key: request.headers.get('CF-Connecting-IP') || 'unknown'})).success) return reply(429, false);

    const raw = await request.text();
    if (raw.length > 4000) return reply(413, false);
    let data;
    try { data = JSON.parse(raw); } catch { return reply(400, false); }
    if (data?._honey) return reply(200, true); // bot: pretend it worked

    const v = {};
    for (const [k, max] of Object.entries(LIMITS)) {
      const s = typeof data?.[k] === 'string' ? data[k].trim() : '';
      if (!s || s.length > max) return reply(400, false);
      v[k] = s;
    }
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(v.email)) return reply(400, false);
    if (data.terms !== 'on' || data.contact_consent !== 'yes') return reply(400, false);

    try {
      await env.EMAIL.send({
        from: FROM, to: env.TO, replyTo: v.email, subject: 'Demo Request',
        text: [...Object.keys(LIMITS).map((k) => `${k}: ${v[k]}`), 'terms accepted: yes', 'contact consent: yes',
          `updates consent: ${data.updates_consent === 'yes' ? 'yes' : 'no'}`, `received: ${new Date().toISOString()}`].join('\n'),
      });
    } catch (e) {
      console.error('send failed', e.code, e.message);
      return reply(502, false);
    }
    return reply(200, true);
  },
};
