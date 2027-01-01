// Run after `vite build`: writes one HTML file per page and language into dist/ (English at /,
// Italian under /it/), so each address has its own title, description, canonical, language links,
// structured data and the page rendered to HTML (the browser then hydrates it). Also writes dist/404.html.
import {stamp} from './lastmod.mjs';
import {dateArticles} from './article-dates.mjs';
import {extendArticles} from './article-extras.mjs';
import {articleNav} from './article-nav.mjs';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';
import {createServer} from 'vite';

const root = new URL('..', import.meta.url).pathname;
const dist = process.argv[2] || join(root, 'dist');
const {copy} = await import(pathToFileURL(join(root, 'src/i18n.js')));
const {pages} = await import(pathToFileURL(join(root, 'src/pages.js')));
const {solutions} = await import(pathToFileURL(join(root, 'src/solutions.js')));
const SITE = 'https://elxentertainment.com';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// first sentences of the text that fit a search snippet
const snippet = (s, max = 158) => {
  let out = '';
  for (const part of s.match(/[^.!?]+[.!?]+/g) || [s]) { if ((out + part).trim().length > max) break; out += part; }
  return (out || s.slice(0, max)).trim();
};
// descriptions written for search results where the page's own intro does not suit them
const custom = {
  en: {
    'how-we-work': 'How we work: we listen, define the plan, build in short steps you can try, then stay on after launch with maintenance, updates and support.',
    pricing: 'Work with ELX Entertainment: a custom project built around your business, or an ELX Consulting session to define what to build.',
    policies: 'How refunds, payments, projects and privacy work at ELX Entertainment.',
  },
  it: {
    'how-we-work': 'Come lavoriamo: ascoltiamo, definiamo il piano, costruiamo a piccoli passi che puoi provare, poi restiamo dopo il lancio con manutenzione, aggiornamenti e assistenza.',
    pricing: 'Lavora con ELX Entertainment: un progetto su misura per la tua attività, oppure una sessione ELX Consulting per definire cosa costruire.',
    policies: 'Come funzionano rimborsi, pagamenti, progetti e privacy in ELX Entertainment.',
  },
};

const urlOf = (lang, path) => `${SITE}/${lang === 'it' ? 'it/' : ''}${path ? path + '/' : ''}`;

function routesFor(lang) {
  const t = copy[lang], P = pages[lang], pre = lang === 'it' ? '/it' : '';
  return [
    ...solutions.map((s, i) => ({path: 'solutions/' + s.slug, name: t.ticker[i], desc: s[lang][0]})),
    {path: '', title: t.title, desc: t.description},
    ...['sectors', 'how-we-work', 'pricing', 'about'].map((path, i) => ({path, name: t.nav[i][1], desc: custom[lang][path] || snippet(P[i].lead)})),
    {path: 'policies', name: t.policies.h, desc: custom[lang].policies},
    {path: 'free-demo', name: t.demo.h, desc: t.demo.lead},
    {path: 'payment-complete', name: t.paid.h, desc: t.paid.lead, noindex: true},
  ];
}

const tpl = readFileSync(join(dist, 'index.html'), 'utf8');
// `to` is a function, so characters like $ in the copy are never read as replacement patterns
const sub = (s, re, to) => { if (!re.test(s)) throw new Error('head tag missing: ' + re); return s.replace(re, to); };
const attr = (v) => (m, g) => g + esc(v) + '"';

// The app picks language and page from `location` when it loads, so it is reloaded for each address.
const vite = await createServer({root, server: {middlewareMode: true, hmr: false, ws: false}, appType: 'custom', optimizeDeps: {noDiscovery: true, include: []}, ssr: {noExternal: [/^@astryxdesign\//]}});
async function render(pathname) {
  globalThis.location = {pathname, search: '', hash: ''};
  vite.moduleGraph.invalidateAll();
  const {default: App} = await vite.ssrLoadModule('/src/App.jsx');
  return renderToString(createElement(App));
}

let count = 0;
for (const lang of ['en', 'it']) {
  for (const r of routesFor(lang)) {
    const url = urlOf(lang, r.path);
    const title = r.path ? `${r.name} · ELX Entertainment` : r.title;
    let h = tpl;
    h = sub(h, /<html lang="[^"]*"/, () => `<html lang="${lang}"`);
    h = sub(h, /<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`);
    h = sub(h, /(<meta name="description" content=")[^"]*"/, attr(r.desc));
    for (const [re, v] of [[/(<meta property="og:title" content=")[^"]*"/, title], [/(<meta property="og:description" content=")[^"]*"/, r.desc],
      [/(<meta name="twitter:title" content=")[^"]*"/, title], [/(<meta name="twitter:description" content=")[^"]*"/, r.desc],
      [/(<meta property="og:locale" content=")[^"]*"/, lang === 'it' ? 'it_IT' : 'en_US']]) h = sub(h, re, attr(v));
    h = sub(h, /(<link rel="canonical" href=")[^"]*"/, attr(url));
    h = sub(h, /(<meta property="og:url" content=")[^"]*"/, attr(url));
    if (r.noindex) h = sub(h, /content="index,follow,max-image-preview:large"/, () => 'content="noindex"');
    let extra = '';
    if (!r.noindex) {
      extra += `<link rel="alternate" hreflang="en" href="${urlOf('en', r.path)}">\n<link rel="alternate" hreflang="it" href="${urlOf('it', r.path)}">\n<link rel="alternate" hreflang="x-default" href="${urlOf('en', r.path)}">\n`;
    }
    const org = {'@id': SITE + '/#org'}; // the Organization block in index.html
    if (!r.path) {
      const offers = solutions.map((s, i) => ({'@type': 'Offer', itemOffered: {'@type': 'Service', name: copy[lang].ticker[i], url: urlOf(lang, 'solutions/' + s.slug)}}));
      const ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebSite', '@id': SITE + '/#website', name: 'ELX Entertainment', url: SITE + '/', inLanguage: ['en', 'it'], publisher: org},
        {'@type': 'Organization', ...org, hasOfferCatalog: {'@type': 'OfferCatalog', name: lang === 'it' ? 'Soluzioni' : 'Solutions', itemListElement: offers}}]};
      extra += `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n`;
    }
    if (r.path && !r.noindex) {
      const ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebPage', '@id': url, url, name: title, description: r.desc, inLanguage: lang, isPartOf: {'@type': 'WebSite', name: 'ELX Entertainment', url: SITE + '/'}},
        {'@type': 'BreadcrumbList', itemListElement: [{'@type': 'ListItem', position: 1, name: 'Home', item: urlOf(lang, '')}, {'@type': 'ListItem', position: 2, name: r.name, item: url}]},
        ...(r.path.startsWith('solutions/') ? [{'@type': 'Service', name: r.name, serviceType: r.name, description: r.desc, url, provider: org}] : [])]};
      extra += `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n`;
    }
    if (extra) h = sub(h, /<\/head>/, () => extra + '</head>');
    const body = await render((lang === 'it' ? '/it' : '') + (r.path ? '/' + r.path : '') + '/');
    // without JavaScript nothing adds the reveal class, so show those blocks
    h = sub(h, /<div id="root"><\/div>/, () => `<div id="root">${body}</div>\n<noscript><style>.r{opacity:1}</style></noscript>`);
    const dir = join(dist, lang === 'it' ? 'it' : '', r.path);
    mkdirSync(dir, {recursive: true});
    writeFileSync(join(dir, 'index.html'), h);
    count++;
  }
}

writeFileSync(join(dist, '404.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found · ELX Entertainment</title><meta name="robots" content="noindex"><meta name="theme-color" content="#08090f"><link rel="icon" href="/favicon.ico" sizes="any"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#08090f;color:#e9ecf5;font:400 1rem/1.6 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif;text-align:center}main{padding:24px}img{height:24px;width:auto}h1{font-weight:300;font-size:2rem;margin:32px 0 8px}p{color:#9aa3b8;margin:0 0 24px}a.b{display:inline-flex;align-items:center;height:36px;padding:0 12px;border-radius:10px;background:oklch(58% .2 260);color:oklch(99% .005 262);box-shadow:inset 0 1px 0 oklch(100% 0 0 / .2);font:500 14px/20px -apple-system,"Segoe UI",Helvetica,Arial,sans-serif;text-decoration:none}a.b:hover{background:oklch(64% .2 260)}</style></head><body><main><img src="/logo-bianco.png" alt="ELX Entertainment" width="834" height="262"><h1>Page not found</h1><p>This address does not exist.</p><a class="b" href="/">Back to home</a></main></body></html>`);
await vite.close();
stamp(join(root, 'public/sitemap.xml'), dist, join(root, 'scripts/lastmod.json'), SITE);
console.log('menu bar on', articleNav(dist, SITE, join(root, 'src/styles.css')), 'article pages');
console.log('tables in', extendArticles(dist, SITE), 'articles');
console.log('dated', dateArticles(dist, join(root, 'scripts/article-dates.json'), SITE), 'articles');
console.log('prerendered', count, 'pages + 404 in', dist);
