// Contrôle du site construit : liens internes, ancres, métadonnées, JSON-LD et style des textes.
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const files = readdirSync('dist', { recursive: true }).map(String);
const html = files.filter((f) => f.endsWith('.html') && !f.startsWith('google'));
const errors = [], fail = (f, m) => errors.push(`${f}: ${m}`);
const titles = new Map(), site = 'https://abiyeenzo.github.io';
const read = (f) => readFileSync(`dist/${f}`, 'utf8');
const one = (s, re) => s.match(re)?.[1];

for (const f of html) {
  const s = read(f), title = one(s, /<title>(.*?)<\/title>/), desc = one(s, /name="description" content="(.*?)"/);
  if ((s.match(/<h1/g) ?? []).length !== 1) fail(f, 'il faut un seul h1');
  if (!title || !desc) fail(f, 'titre ou description absent');
  if (title?.length > 65) fail(f, `titre de ${title.length} caractères`);
  if (desc?.length > 160) fail(f, `description de ${desc.length} caractères`);
  if (titles.has(title)) fail(f, `titre identique à ${titles.get(title)}`);
  titles.set(title, f);
  if (s.includes('"ProfilePage"') && !/"ProfilePage".*?"dateModified":"[\d-]+T[\d:]+[+-]\d\d:\d\d"/s.test(s)) fail(f, 'dateModified du profil sans heure ni fuseau');
  if (f !== '404.html') {
    const url = `${site}/${f.replace(/index\.html$/, '')}`;
    if (one(s, /rel="canonical" href="(.*?)"/) !== url) fail(f, 'canonical incorrect');
    if (!read('sitemap.xml').includes(`<loc>${url}</loc>`)) fail(f, 'absent du sitemap');
  }
  for (const [, j] of s.matchAll(/ld\+json">(.*?)<\/script>/gs)) JSON.parse(j);
  const ids = [...s.matchAll(/ id="(.*?)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) fail(f, 'id en double');
  for (const [, raw] of s.matchAll(/(?:href|src|srcset)="(.*?)"/g)) {
    const u = raw.startsWith(site) ? raw.slice(site.length) || '/' : raw;
    if (/^(https?:|mailto:)/.test(u) || /^\/(lilos|easy-language)\//.test(u)) continue;
    const [path, hash] = u.split('#');
    const target = path ? path.slice(1) + (path.endsWith('/') ? 'index.html' : '') : f;
    if (!existsSync(`dist/${target}`)) fail(f, `lien cassé ${u}`);
    else if (hash && target.endsWith('.html') && hash !== 'project' && !read(target).includes(`id="${hash}"`)) fail(f, `ancre absente ${u}`);
  }
}
for (const f of [...html, 'llms.txt', 'llms-full.txt']) if (/[\u2013\u2014]|\p{Extended_Pictographic}/u.test(read(f).replace(/©/g, ''))) fail(f, 'tiret long ou emoji');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`${html.length} pages contrôlées, aucune erreur`);
