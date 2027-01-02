// Replaces the menu bar in the built article pages with the site's current one, so it cannot go stale.
import {readFileSync, writeFileSync} from 'node:fs';

const HEADER = /<header class="nav">[\s\S]*?<\/header>/;

// the bar's rules from the site stylesheet, including the ones inside media queries
function walk(css) {
  const out = [];
  for (let i = 0, j; (j = css.indexOf('{', i)) >= 0;) {
    const sel = css.slice(i, j).split(';').pop().trim();
    let depth = 1, k = j + 1;
    for (; depth; k++) depth += css[k] === '{' ? 1 : css[k] === '}' ? -1 : 0;
    const body = css.slice(j + 1, k - 1);
    if (sel.startsWith('@media')) { const inner = walk(body); if (inner.length) out.push(`${sel}{${inner.join('')}}`); }
    else if (/\.(nav|nav-in|nav-links|nav-end|nav-cta|nav-foot|brand|langs|flag|burger|sol|sol-back|mega)(?![\w-])/.test(sel) && !/\.(menu-page|pg-)/.test(sel)) out.push(`${sel}{${body}}`);
    i = k;
  }
  return out;
}

// the articles are light pages: same layout, white colours
const LIGHT = `body{padding-top:76px}
.nav{--paper:#fff;--ink:#030713;--ink-2:#333b4f;--ink-3:#6b7385;--accent-ink:#2f63cc;color:var(--ink);font:400 14px/1.43 Figtree,-apple-system,system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
.nav *{box-sizing:border-box}.nav a{text-decoration:none}.nav .brand img{aspect-ratio:auto;border-radius:0}
.nav .nav-in,.nav.solid .nav-in{background:#fff;border-color:#e5e8ef;box-shadow:0 12px 32px -16px rgb(3 7 19 / .25)}
.nav .flag:not([aria-current]){box-shadow:0 0 0 1px rgb(3 7 19 / .14)}
.nav .nav-links a,.nav .brand,.nav .sol>button{color:var(--ink)}.nav .nav-links>a::after,.nav .sol>button::after{background:var(--ink)}
.nav .mega{background:#fff;border-color:#e5e8ef;box-shadow:0 18px 32px -20px rgb(3 7 19 / .25)}.nav .mega>div+div{border-color:#e5e8ef}
.nav .mega a:hover,.nav .mega a:focus-visible{background:#eef1f6}
@media (min-width:761px){.nav:has(.sol>[aria-expanded="true"]) .nav-in{background:#fff;border-color:#e5e8ef}}
@media (min-width:761px){header.nav.nav::before{display:none}}
@media (max-width:760px){body{padding-top:64px}.nav .burger{background:#eef1f6}.nav.open .nav-links{background:#fff;border-color:#e5e8ef}
.nav.open .nav-links>a,.nav.open .sol>button{border-color:#e5e8ef}.nav.open .nav-links a[aria-current="page"]{background:#eef1f6}.nav .sol-back{background:#fff;color:var(--ink)}
.nav.nav.open .nav-in{background:#fff}.nav.open .nav-links a.flag{padding:0}.nav.open .nav-links .nav-foot a.nav-cta{height:44px;padding:0 20px;border-radius:999px;font-size:.9375rem;font-weight:600}}`;

// what React does on the site: phone menu button, Solutions dropdown
const SCRIPT = `<script>(()=>{const n=document.querySelector('header.nav'),s=n.querySelector('.sol'),b=s.querySelector('button'),m=s.querySelector('.mega'),g=n.querySelector('.burger');
const set=o=>{m.classList.toggle('on',o);b.setAttribute('aria-expanded',o)},hover=()=>matchMedia('(hover:hover) and (min-width:761px)').matches;
g.onclick=()=>g.setAttribute('aria-expanded',n.classList.toggle('open'));
b.onclick=e=>set(hover()&&e.detail?true:!m.classList.contains('on'));
s.onmouseenter=()=>hover()&&set(true);s.onmouseleave=()=>hover()&&set(false);
m.querySelector('.sol-back').onclick=()=>set(false);
addEventListener('keydown',e=>e.key==='Escape'&&set(false));
addEventListener('pointerdown',e=>s.contains(e.target)||set(false));})()</script>`;

export function articleNav(dist, site, stylesheet) {
  const css = readFileSync(stylesheet, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const tokens = {};
  for (const [, name, value] of css.matchAll(/(--(?:paper|ink|ink-2|ink-3|accent|accent-hi|accent-ink|ease|font-body|s[1-9]))\s*:\s*([^;}]+)/g)) tokens[name] ??= value;
  const style = `<style>:root{${Object.entries(tokens).map(([n, v]) => `${n}:${v}`).join(';')}}\n${walk(css).join('')}\n${LIGHT}</style>\n`;
  const headers = {en: '/index.html', it: '/it/index.html'};
  for (const lang in headers) headers[lang] = readFileSync(dist + headers[lang], 'utf8').match(HEADER)[0];

  const paths = [...readFileSync(dist + '/sitemap.xml', 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1].slice(site.length))
    .filter((p) => /^(\/it)?\/articles\/([^/]+\/)?$/.test(p));
  for (const path of paths) {
    const lang = path.startsWith('/it/') ? 'it' : 'en', file = dist + path + 'index.html';
    const h = readFileSync(file, 'utf8'), old = h.match(HEADER)[0];
    // the old bar already knows each page's twin in the other language
    const twin = Object.fromEntries([...old.matchAll(/<a href="([^"]*)" class="flag"[^>]*? lang="(\w\w)"/g)].map((m) => [m[2], m[1]]));
    let flags = 0;
    const header = headers[lang]
      .replace(/<button type="button"( class="flag"[^>]*? lang="(\w\w)"[^>]*)>([\s\S]*?)<\/button>/g, (_, attrs, l, inner) => { flags++; return `<a href="${twin[l]}"${attrs}>${inner}</a>`; })
      .replace('src="/logo-nav.png"', 'src="/images/logo.png"') // the dark logo, for a white bar
      .replaceAll(' aria-pressed="true"', ' aria-current="true"').replaceAll(' aria-pressed="false"', '')
      .replaceAll('href="#contatti"', `href="${lang === 'it' ? '/it' : ''}/#contatti"`);
    if (!flags || !twin.en || !twin.it) throw new Error(`${path}: language flags not found`);
    writeFileSync(file, h.replace(HEADER, () => header + SCRIPT).replace('</head>', () => style + '</head>'));
  }
  return paths.length;
}
