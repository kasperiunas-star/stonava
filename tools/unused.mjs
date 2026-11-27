// Static dead-code report: CSS classes, i18n keys and public files that nothing references.
//   node tools/unused.mjs
import fs from 'node:fs';
import path from 'node:path';

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const read = (f) => fs.readFileSync(f, 'utf8');
const code = walk('src').filter((f) => /\.tsx?$/.test(f)).map(read).join('\n') + read('index.html');
const codeNoI18n = walk('src').filter((f) => /\.tsx?$/.test(f) && !f.includes('i18n')).map(read).join('\n');
const css = walk('src/styles').map(read).join('\n');

const classes = [...new Set([...css.matchAll(/\.([a-z][a-z0-9_-]+)/gi)].map((m) => m[1]))].filter((c) => !/^(webp|svg|png|jpg|css|lt)$/.test(c));
console.log('CSS classes not referenced in src/index.html:\n  ' + (classes.filter((c) => !code.includes(c)).join(' ') || '-'));

const keys = [...new Set([...read('src/i18n/lt.ts').matchAll(/^\s+([a-zA-Z]+):/gm)].map((m) => m[1]))];
const generic = ['icon', 'id', 'title', 'text', 'label', 'alt', 'scope', 'imageAlt', 'items', 'steps', 'audience'];
console.log('i18n keys not referenced (t.<...>.key):\n  ' + (keys.filter((k) => !generic.includes(k) && !new RegExp(`\\.${k}\\b`).test(codeNoI18n)).join(' ') || '-'));

const refs = code + css + read('scripts/prerender.mjs') + read('public/site.webmanifest') + read('src/seo.ts');
const pub = walk('public').map((f) => f.split(path.sep).join('/').replace(/^public/, ''));
const unusedPub = pub.filter((p) => !refs.includes(p) && !refs.includes(p.replace(/-\d+\.webp$/, '')));
console.log('public files not referenced:\n  ' + (unusedPub.join(' ') || '-'));
