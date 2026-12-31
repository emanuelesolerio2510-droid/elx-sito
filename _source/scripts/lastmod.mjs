// Sitemap lastmod dates: a page's date moves only when what a reader sees on it changes.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';

export const fingerprint = (h) => createHash('sha1').update([
  h.match(/<title>[^<]*/)?.[0], h.match(/name="description" content="[^"]*/)?.[0],
  h.replace(/^[\s\S]*?<body[^>]*>/, '').replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '),
].join(' ').replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 16);

export function stamp(sitemap, dist, store, site) {
  const seen = existsSync(store) ? JSON.parse(readFileSync(store, 'utf8')) : {};
  const today = new Date().toISOString().slice(0, 10);
  const out = readFileSync(sitemap, 'utf8').replace(/<loc>([^<]*)<\/loc>/g, (m, url) => {
    const path = url.slice(site.length), file = dist + path + (path.endsWith('/') ? 'index.html' : '');
    const hash = fingerprint(readFileSync(file, 'utf8')); // throws if the sitemap lists a page that was not built
    if (seen[path]?.[0] !== hash) seen[path] = [hash, today];
    return `${m}<lastmod>${seen[path][1]}</lastmod>`;
  });
  writeFileSync(dist + '/sitemap.xml', out);
  writeFileSync(store, JSON.stringify(seen, null, 1) + '\n');
}
