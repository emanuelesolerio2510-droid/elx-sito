// Adds to each built article: key takeaways, a comparison table where one helps, and image descriptions.
// Data: takeaways-{en,it}.txt, article-tables.txt, image-alts.txt. A missing or unmatched entry fails the build.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const plain = (s) => s.replace(/<[^>]+>/g, '').replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&amp;', '&').trim();

// "## head" followed by lines
const blocks = (file) => new Map(readFileSync(new URL(file, import.meta.url), 'utf8').split(/^## /m).slice(1)
  .map((b) => b.trim().split('\n')).map(([head, ...lines]) => [head, lines]));

const CSS = '<style>.take .ours>span{display:block;font-size:13px;color:#5b6478}.take .ours a{display:flex;align-items:center;gap:10px;margin-top:6px;font-weight:600}.take .ours .os-icon{flex:none;width:32px;height:32px}@media (min-width:700px){.take:has(.ours){display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:32px}.take:has(.ours)>:not(.ours){grid-column:1}.take>.ours{grid-column:2;grid-row:1/span 2;align-self:center;max-width:190px;padding-left:clamp(20px,4vw,48px);border-left:1px solid #dde4f1}}@media (max-width:699px){.take>.ours{margin-top:16px}}.take{margin:32px 0 0;padding:28px clamp(20px,4vw,48px);border-radius:24px;border:1px solid #e3e9f5;background:#f7f9fd}' +
  '.take>p:first-child{margin:0 0 12px;font:500 22px/1.2 "Urbanist","Instrument Sans",sans-serif;color:#030713}.take ul{margin:0;padding-left:20px}.take li+li{margin-top:8px}' +
  '.cmp{overflow-x:auto;margin:24px 0}.cmp table{width:100%;overflow-wrap:break-word;border-collapse:collapse;font-size:16px;line-height:1.45}' +
  '.cmp th,.cmp td{padding:12px 14px;border-bottom:1px solid #e3e9f5;text-align:left;vertical-align:top}.cmp thead th{background:#f7f9fd}.estimate,.side .go{display:flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 14px 0 16px;border-radius:999px;background:oklch(58% .2 260);color:#fff;font:600 13px/1 Figtree,-apple-system,system-ui,sans-serif;text-decoration:none;box-shadow:inset 0 1px 0 oklch(100% 0 0 / .2)}.estimate{position:fixed;z-index:40;right:20px;bottom:calc(20px + env(safe-area-inset-bottom))}.estimate:hover,.side .go:hover{background:oklch(64% .2 260);gap:9px}body:has(.estimate){padding-bottom:88px}.side{display:none}@media (min-width:1000px){.side.toc{padding-bottom:24px}.side.toc ol{flex:1;display:flex;flex-direction:column}.side.toc li{flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;max-height:76px}}@media (min-width:1000px){.side.toc.toc ol{max-height:calc(var(--n) * 52px);margin-bottom:0}.side.toc.toc .go{margin:auto 0}}.dock,.dock>.estimate.in{display:none}@media (max-width:699px){.take>.ours{display:none}.take:has(+.dock){padding-bottom:17px;border-bottom-color:transparent;border-radius:24px 24px 0 0;transition:border-radius .35s ease,border-color .35s ease}.take:has(+.dock.held){border-bottom-color:#e3e9f5;border-radius:24px}.dock{position:sticky;z-index:29;top:var(--t,calc(100vh - 90px));display:grid;grid-template-columns:minmax(0,1fr) auto;align-content:center;align-items:center;column-gap:10px;box-sizing:border-box;height:82px;padding:0 clamp(20px,4vw,48px);background:#f7f9fd;border:1px solid #e3e9f5;border-radius:0 0 24px 24px;transition:border-radius .35s ease,box-shadow .35s ease,top .3s ease-out}.dock>a.our-link{display:flex;align-items:center;gap:10px;min-width:0;margin:0;color:#030713;text-decoration:none}.dock .os-icon{flex:none;width:42px;height:42px}.dock .our-link>span{display:flex;flex-direction:column;gap:3px;min-width:0}.dock small{font-size:12px;line-height:1.2;color:#6b7385}.dock b{overflow:hidden;white-space:nowrap;font-size:16px;font-weight:600;line-height:1.25}.dock>.estimate.in{display:inline-flex;position:static;grid-column:2;align-self:center;margin:0;gap:6px;color:#fff;white-space:nowrap}.dock.tight{padding-inline:14px;column-gap:8px}.dock.tight .os-icon{width:36px;height:36px}.dock.tight>.our-link{gap:8px}.dock.tight>.estimate.in{padding:0 10px 0 12px}.dock.held{border-radius:41px;box-shadow:0 12px 30px -12px rgb(3 7 19 / .3)}body:has(.estimate.in)>.estimate{display:none}}@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}@media (min-width:1000px){:root{--side:clamp(280px,27vw,380px)}.side.toc{display:flex;flex-direction:column;box-sizing:border-box;position:sticky;z-index:5;top:144px;height:calc(100vh - 168px);flex:none;width:var(--side);margin:44px 0 0;padding:24px;overflow-y:auto}.sided{display:flex;gap:32px;align-items:flex-start}.sided>.body{flex:1;min-width:0}.side.toc ol{columns:1}main{max-width:1480px;padding-inline:32px}.side.toc li a{padding:clamp(6px,calc(2.4vh - 14px),16px) 0;line-height:1.3}.side .go{flex:none;align-self:center;margin-top:auto;box-sizing:border-box;letter-spacing:normal;position:relative;left:0;transition:background-color .2s,gap .2s,left .2s}.side .go:hover{left:-1.5px}.side .go::before{content:none}.side .go:hover{transform:none;color:#fff}article .toc,.estimate{display:none}body:has(.estimate){padding-bottom:0}article h2{scroll-margin-top:96px}}@media (min-width:1000px) and (max-height:1050px){.side.toc{padding:10px 20px}.side.toc p{font-size:22px;margin-bottom:8px}.side.toc li a{font-size:15px;line-height:1.25;gap:12px}.side.toc li a::before{width:28px;height:28px;font-size:12px}.side .go{margin-top:12px}}@media (min-width:1000px) and (max-height:760px){.side.toc p{font-size:18px;margin-bottom:4px}.side.toc li a{font-size:13px;padding:3px 0}.side.toc li a::before{width:22px;height:22px;font-size:11px}.side .go{margin-top:8px}}@media (max-width:520px){.cmp table{font-size:13.5px}.cmp th,.cmp td{padding:10px 7px}}</style>\n';

export function extendArticles(dist, site) {
  const take = {en: blocks('takeaways-en.txt'), it: blocks('takeaways-it.txt')};
  const tables = new Map([...blocks('article-tables.txt')].map(([head, rows]) => {
    const [slug, after] = head.split(' | ');
    return [slug, {after, rows: rows.map((r) => r.split('|').map((c) => c.trim()))}];
  }));
  const alts = new Map(readFileSync(new URL('image-alts.txt', import.meta.url), 'utf8').trim().split('\n')
    .map((l) => l.split('|')).map(([name, en, it]) => [name, {en, it}]));
  // which estimator each article points to; articles not listed are informational
  const estimator = new Map([...blocks('article-estimate.txt')].flatMap(([solution, lines]) => lines.join(' ').split(' ').map((slug) => [slug, solution])));
  const seen = new Set(), done = new Set();
  const locs = [...readFileSync(dist + '/sitemap.xml', 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
  for (const url of locs) {
    const path = url.slice(site.length), m = path.match(/^(\/it)?\/articles\/([^/]+)\/$/);
    if (!m) continue;
    const lang = m[1] ? 'it' : 'en', slug = m[2], file = dist + path + 'index.html';
    const need = (ok, what) => { if (!ok) throw new Error(`${path}: ${what}`); return ok; };
    let h = readFileSync(file, 'utf8');

    const points = need(take[lang].get(slug), 'no takeaways').map((l) => `<li>${esc(l.replace(/^- /, ''))}</li>`).join('');
    need(h.includes('<nav class="toc"'), 'no table of contents');
    // only pages read while looking to buy get the estimate button
    const solution = estimator.get(slug), target = `${m[1] ?? ''}/solutions/${solution}/`;
    // the "Our solution" line moves from the end of the article into the takeaways box
    let ours = '', dock = '';
    h = h.replace(/<p class="see">(Our solution|La nostra soluzione): (<a [^>]*>[^<]*<\/a>)<\/p>\n?/, (_, label, link) => {
      // the product's icon, copied from the Solutions menu with its own gradient ids
      const name = need(link.match(/solutions\/([^/"]+)\/"/), 'no solution link')[1];
      const icon = need(h.match(new RegExp(`<a href="[^"]*/solutions/${name}/"[^>]*>(<svg class="os-icon"[\\s\\S]*?</svg>)`)), `no icon for ${name}`)[1].replaceAll('-menu', '-ours');
      const line = (svg) => `<span>${label}</span>${link.replace('>', () => `>${svg}`)}`;
      ours = `<div class="ours">${line(icon)}</div>`;
      dock = `<div class="dock">${link.replace('<a ', '<a class="our-link" ').replace(/>([^<]*)<\/a>/, (_, name) => `>${icon.replaceAll('-ours', '-dock')}<span><small>${label}</small><b>${name}</b></span></a>`)}</div>`;
      return '';
    });
    if (ours) h = h.replace('</body>', () => `<script>{const d=document.querySelector('.dock'),b=document.querySelector('.take'),f=()=>d.classList.toggle('held',b.getBoundingClientRect().bottom<d.getBoundingClientRect().top-1),m=()=>{const a=d.querySelector('b'),fit=(min)=>{for(let z=parseFloat(getComputedStyle(a).fontSize);z>min&&a.scrollWidth>a.clientWidth;)a.style.fontSize=(z-=.5)+'px'};a.style.fontSize='';d.classList.remove('tight');fit(13);if(a.scrollWidth>a.clientWidth){d.classList.add('tight');a.style.fontSize='';fit(10)}d.style.setProperty('--t',Math.min(innerHeight-90,b.getBoundingClientRect().bottom+scrollY)+'px');f()};addEventListener('scroll',f,{passive:true});addEventListener('resize',m);addEventListener('load',m);m()}</script>\n</body>`);
    h = h.replace('<nav class="toc"', () => `<aside class="take"><p>${lang === 'it' ? 'In breve' : 'Key takeaways'}</p><ul>${points}</ul>${ours}</aside>${dock}\n<nav class="toc"`);
    // stays in view while reading; the closing contact box is left as it was
    if (solution) {
      need(existsSync(dist + target + 'index.html'), `no page ${target}`);
      need(h.includes('</body>'), 'no body end');
      // on these pages the menu bar button asks for a quote too
      const contact = /(<a class="nav-cta" href=")[^"]*("[^>]*>)[^<]*(?=<span)/g;
      need(h.match(contact), 'no menu bar button');
      h = h.replace(contact, (_, a, b) => `${a}${target}#estimate${b}${lang === 'it' ? 'Preventivo' : 'Get a quote'}`);
      h = h.replace('</body>', () => `<a class="estimate" href="${target}#estimate">${lang === 'it' ? '<span class="quote-label"><span>Richiedi un </span>preventivo</span>' : 'Get a quote'}<span aria-hidden="true">→</span></a>\n</body>`);
      // the same button inside the solution box, so the two travel and dock together
      h = h.replace(/(<div class="dock">[\s\S]*?<\/a>)(<\/div>)/, (_, a, b) => `${a}<a class="estimate in" href="${target}#estimate">${lang === 'it' ? 'Preventivo' : 'Get a quote'}<span aria-hidden="true">→</span></a>${b}`);
      seen.add(slug);
    }

    // desktop: the index and the estimate button stay in a left column; phones keep the index in the article
    const index = need(h.match(/<nav class="toc" aria-label="([^"]*)"><p>([\s\S]*?)<\/p>(<ol>[\s\S]*?<\/ol>)<\/nav>/), 'no index list');
    const cta = solution ? `<a class="go" href="${target}#estimate">${lang === 'it' ? 'Richiedi un preventivo' : 'Get a quote'}<span aria-hidden="true">→</span></a>` : '';
    need(h.includes('<main>') && h.includes('</main>'), 'no main');
    h = h.replace('<main>', () => `<main><div class="sided"><nav class="side toc" aria-label="${index[1]}"><p>${index[2]}</p>${index[3].replace('<ol>', () => `<ol style="--n:${index[3].split('<li').length - 1}">`)}${cta}</nav><div class="body">`)
      .replace('</main>', () => '</div></div></main>');

    const t = tables.get(slug);
    if (t) {
      const head = need([...h.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].find((x) => plain(x[1]) === t.after), `no heading "${t.after}"`);
      const from = head.index + head[0].length, at = from + need(h.slice(from).match(/<(h2|figure|details|aside)\b/), 'no end of section').index;
      const [cols, ...rows] = t.rows;
      const table = `<div class="cmp"><table><thead><tr>${cols.map((c) => c ? `<th scope="col">${esc(c)}</th>` : '<td></td>').join('')}</tr></thead><tbody>` +
        rows.map(([first, ...rest]) => `<tr><th scope="row">${esc(first)}</th>${rest.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>\n';
      h = h.slice(0, at) + table + h.slice(at);
      done.add(slug);
    }

    h = h.replace(/<article>[\s\S]*?<\/article>/, (a) => a.replace(/<img[^>]*>/g, (img) => {
      const name = img.match(/ src="[^"]*\/([^"/]+)\.jpg"/)?.[1];
      const alt = need(alts.get(name), `no description for image ${name}`)[lang];
      need(/ alt="[^"]*"/.test(img), `no alt attribute on ${name}`);
      return img.replace(/ alt="[^"]*"/, () => ` alt="${esc(alt)}"`);
    }));

    writeFileSync(file, h.replace('</head>', () => CSS + '</head>'));
  }
  for (const slug of estimator.keys()) if (!seen.has(slug)) throw new Error(`estimate button for unknown article ${slug}`);
  for (const slug of tables.keys()) if (!done.has(slug)) throw new Error(`table for unknown article ${slug}`);
  return done.size;
}
