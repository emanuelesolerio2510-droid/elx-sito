// The dock previews on the home page: one screenshot of each solution page's top, per language.
// Run after a build (`node scripts/previews.mjs`) whenever a solution hero changes, then build again.
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {createServer} from 'node:http';
import {readFile, mkdir, rm, stat} from 'node:fs/promises';
import {extname, join, resolve} from 'node:path';
import {solutions} from '../src/solutions.js';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dist = resolve(import.meta.dirname, '../dist'), out = resolve(import.meta.dirname, '../public/previews');
const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2'};
// without the menu its space is blank: lift the page until the first thing drawn sits 24px from the top
const LIFT = `<script>addEventListener('load', () => setTimeout(() => {
  const tops = [...document.querySelectorAll('header#top :is(h1,p,img,input,text,rect,circle,.macwin,.term,.cx>*,.ops-hero,.ds-parts>*)')]
    .filter((e) => !e.closest('.glyphs,.sr-only,defs,clipPath'))
    .map((e) => e.getBoundingClientRect()).filter((r) => r.width > 4 && r.height > 4 && r.width < 1200).map((r) => r.top);
  const title = document.querySelector('header#top .walltitle'); // analytics: its title sits under the charts
  const lift = title ? title.getBoundingClientRect().bottom + 32 - 560 : Math.min(...tops) - 24;
  if (lift > 0 && lift < 400) document.body.style.marginTop = -lift + 'px';
}, 1500))</script>`;
const server = createServer(async (req, res) => {
  let file = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(dist)) return res.writeHead(403).end();
  if (file.endsWith('/')) file += 'index.html';
  try {
    let body = await readFile(file);
    // the preview window has its own bar, so the page's menu is left out
    if (file.endsWith('.html')) body = String(body).replace('</head>', '<style>.nav{display:none}</style>' + LIFT + '</head>');
    res.writeHead(200, {'content-type': TYPES[extname(file)] || 'application/octet-stream'}).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.once('listening', ok));
const run = promisify(execFile);
for (const lang of ['en', 'it']) {
  await mkdir(join(out, lang), {recursive: true});
  for (const {slug} of solutions) {
    const png = join(out, lang, slug + '.png'), jpg = join(out, lang, slug + '.jpg');
    await run(CHROME, ['--headless=new', '--hide-scrollbars', '--force-device-scale-factor=1.5', '--window-size=1280,560', '--virtual-time-budget=5000', `--screenshot=${png}`,
      `http://127.0.0.1:${server.address().port}${lang === 'it' ? '/it' : ''}/solutions/${slug}/`], {timeout: 60000});
    await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '72', png, '--out', jpg]);
    await rm(png, {force: true});
    if ((await stat(jpg)).size < 8000) throw new Error(`blank preview: ${lang}/${slug}`);
    console.log(lang, slug);
  }
}
server.close();
