// Astryx ships the CSS of every component; drop the atomic (.x1abc) rules no built script can ever set.
import postcss from 'postcss';

const atom = /\.(x[0-9a-z]{4,})/g;

export const pruneCss = (css, js) => {
  const used = new Set(js.match(/\bx[0-9a-z]{4,}\b/g));
  const root = postcss.parse(css);
  root.walkRules((rule) => {
    // atoms inside (...) such as :not(.x) do not count: keep the rule then
    const keep = rule.selectors.filter((sel) => [...sel.replace(/\([^()]*\)/g, '').matchAll(atom)].every((m) => used.has(m[1])));
    if (!keep.length) rule.remove();
    else if (keep.length < rule.selectors.length) rule.selectors = keep;
  });
  return root.toString();
};

export default () => ({
  name: 'prune-atomic-css',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const files = Object.values(bundle);
    const js = files.filter((f) => f.type === 'chunk').map((f) => f.code).join('\n');
    for (const f of files) if (f.fileName.endsWith('.css')) f.source = pruneCss(String(f.source), js);
  },
});
