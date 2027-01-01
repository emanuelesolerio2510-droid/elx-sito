// Article structured data: dateModified moves only when the article's own text changes.
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';

export const textOf = (h) => h.match(/<article>[\s\S]*?<\/article>/)[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
export const hashOf = (h) => createHash('sha1').update(textOf(h)).digest('hex').slice(0, 16);

export function dateArticles(dist, store, site) {
  const seen = JSON.parse(readFileSync(store, 'utf8'));
  const today = new Date().toISOString().slice(0, 10);
  const locs = [...readFileSync(dist + '/sitemap.xml', 'utf8').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
  let n = 0;
  for (const url of locs) {
    const path = url.slice(site.length);
    if (!/^(\/it)?\/articles\/[^/]+\/$/.test(path)) continue;
    const file = dist + path + 'index.html', h = readFileSync(file, 'utf8'), hash = hashOf(h);
    const [old, published = today, modified = today] = seen[path] ?? [];
    seen[path] = [hash, published, old === hash ? modified : today];
    const ld = {'@context': 'https://schema.org', '@type': 'Article', headline: h.match(/<h1>([\s\S]*?)<\/h1>/)[1].replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"'),
      datePublished: published, dateModified: seen[path][2], mainEntityOfPage: url, author: {'@type': 'Organization', name: 'ELX Entertainment', url: site + '/'}};
    writeFileSync(file, h.replace('<title>', () => `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n<title>`));
    n++;
  }
  writeFileSync(store, JSON.stringify(seen, null, 1) + '\n');
  return n;
}
