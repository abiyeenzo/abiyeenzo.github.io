import { build } from 'esbuild';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname } from 'node:path';
import { OUTLINE, HOLE } from '../src/js/glyph.js';
import { CERTS, CLIENTS, EMAIL, FULL_NAME, LAYERS, MORE, PROFILES, SECURITY, SITE, T } from '../src/content.mjs';

const SEO = {
  'take-the-flag': { fr: 'capture de drapeau sur Roblox', en: 'capture the flag on Roblox' },
  'totp-companion': { fr: 'codes 2FA sur Windows', en: '2FA codes on Windows' },
  'sentinel-net': { fr: 'scanner réseau défensif en Go', en: 'defensive network scanner in Go' },
  'easy-language': { fr: 'langage de programmation en français', en: 'a programming language in French' },
  lilos: { fr: "système d'exploitation écrit de zéro", en: 'an operating system written from scratch' },
};

const OUT = 'dist', UPDATED_AT = '2026-12-25T04:57:53+01:00', UPDATED = UPDATED_AT.slice(0, 10);
const esc = (s) => String(s).replace(/ (?=[:;?!»])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const put = async (path, body) => { await mkdir(dirname(`${OUT}/${path}`), { recursive: true }); await writeFile(`${OUT}/${path}`, body); };
const d = [OUTLINE, HOLE].map((o) => 'M' + o.map(([x, y]) => `${x} ${+(7 - y).toFixed(3)}`).join('L') + 'Z').join('');
const mark = `<svg viewBox="0 0 10 7" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${d}"/></svg>`;
const plus = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1v14M1 8h14" stroke="currentColor" stroke-width="2" fill="none"/></svg>';
const PLATE = [['#c6d8e2', '#06202f'], ['#15608c', '#fff'], ['#0c3f5c', '#fff'], ['#c3d0d7', '#06202f'], ['#9c572b', '#fff']];

await rm(OUT, { recursive: true, force: true });
await cp('src/static', OUT, { recursive: true });
const font = 'node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2';
await cp(font, `${OUT}/assets/archivo.woff2`);
await build({ entryPoints: ['src/js/main.js'], bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2022', outdir: `${OUT}/assets/js`, entryNames: '[name]-[hash]', chunkNames: '[name]-[hash]', metafile: true, legalComments: 'none' })
  .then((r) => { globalThis.main = '/' + Object.keys(r.metafile.outputs).find((f) => /main-/.test(f)).replace(`${OUT}/`, ''); });
const css = (await build({ entryPoints: ['src/css/style.css'], minify: true, write: false, external: ['/assets/*'], bundle: true })).outputFiles[0].text;
const cssFile = `/assets/style-${createHash('sha256').update(css).digest('hex').slice(0, 8)}.css`;
await put(cssFile.slice(1), css);

const personId = `${SITE}/#person`;
const person = (l) => ({
  '@type': 'Person', '@id': personId, name: 'Abiye Enzo', alternateName: [FULL_NAME, 'abiyeenzo', 'abiye_enzo'], url: `${SITE}/`,
  description: T[l].desc, jobTitle: [...T[l].job, T[l].role], email: `mailto:${EMAIL}`, image: `${SITE}/assets/og-${l}.jpg`,
  knowsLanguage: ['fr', 'en'], sameAs: PROFILES.map((p) => p[1]),
  worksFor: [{ '@type': 'Organization', name: 'TechBros.Space', url: 'https://techbros.space/', founder: { '@id': personId }, address: { '@type': 'PostalAddress', addressLocality: 'Douala', addressCountry: 'CM' } }, { '@type': 'Organization', name: 'Æ Corporation', alternateName: 'AE Corporation', logo: `${SITE}/assets/images/logo.png`, founder: { '@id': personId } }],
  knowsAbout: ['Operating systems', 'Programming languages', 'Computer security', 'Penetration testing', 'Web development', 'C', 'Python', 'Go', 'JavaScript', 'TypeScript', 'PHP'],
  hasCredential: CERTS.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.name, credentialCategory: 'certificate', recognizedBy: { '@type': 'Organization', name: c.org }, ...(c.url && { url: c.url }), ...(c.date && { dateCreated: c.date }) })),
});
const website = (l) => ({ '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Abiye Enzo', inLanguage: ['fr', 'en'], publisher: { '@id': personId } });
const project = (p, l) => ({
  '@type': p.type, '@id': SITE + T[l].projects + p.slug + '/#project', name: p[l].name, description: p[l].line + ' ' + p[l].text, url: SITE + T[l].projects + p.slug + '/',
  author: { '@id': personId }, ...(p.date && { dateModified: p.date }),
  ...(p.type === 'SoftwareSourceCode' ? { programmingLanguage: p.lang, codeRepository: p.repo } : { ...(p.repo && { sameAs: p.repo }) }),
  ...(p.type === 'SoftwareApplication' && { operatingSystem: p.os, applicationCategory: p.category, installUrl: p.url, softwareVersion: p.version }),
  ...(p.type === 'VideoGame' && { gamePlatform: 'Roblox', playMode: 'MultiPlayer' }),
  ...(p.license && { license: 'https://opensource.org/license/mit' }),
});

const pages = [];
function shell({ l, path, alt, title, desc, body, graph, home, noindex, top = '' }) {
  const t = T[l], o = l === 'fr' ? 'en' : 'fr', at = home ? '' : t.home;
  if (!noindex) pages.push({ l, path, alt });
  const links = noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE + path}">
<link rel="alternate" hreflang="${l}" href="${SITE + path}">
<link rel="alternate" hreflang="${o}" href="${SITE + alt}">
<link rel="alternate" hreflang="x-default" href="${SITE + (l === 'fr' ? path : alt)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`;
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${links}
<meta name="author" content="Abiye Enzo">
<meta name="google-site-verification" content="google7ef8940673f9f0ad">
<meta name="theme-color" content="#dce6eb">
<meta property="og:type" content="${home ? 'profile' : 'article'}">
<meta property="og:site_name" content="Abiye Enzo">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE + path}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:image" content="${SITE}/assets/og-${l}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:creator" content="@abiye_enzo">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${cssFile}">
${home ? `<script type="module" src="${main}"></script>` : ''}
${graph ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="top"${top}>
<a class="name" href="${t.home}">${mark}<span>Abiye Enzo</span></a>
<nav aria-label="${l === 'fr' ? 'Principale' : 'Main'}"><a href="${t.projects}">${t.nav.work}</a><a href="${at}#clients">${t.nav.clients}</a><a href="${at}#securite">${t.nav.security}</a><a href="${at}#contact">${t.nav.contact}</a></nav>
<a href="${alt}" hreflang="${o}" lang="${o}">${t.other}</a>
</header>
<main id="main">
${body.replace(/(\p{L})'(?=\p{L})/gu, '$1’')}
</main>
<footer class="foot">${PROFILES.map(([n, u]) => `<a href="${u}" rel="me">${n}</a>`).join('')}<a href="https://github.com/abiyeenzo/abiyeenzo.github.io">${t.sourceSite}</a><a href="${t.legal}">${t.legalTitle}</a><span class="end">© 2026 Abiye Enzo</span></footer>
</body>
</html>
`;
}

const row = (x, l) => `<li><h3>${x.url ? `<a href="${x.url}">${esc(x.name)}</a>` : esc(x.name)}</h3><p>${esc(x[l])}</p><span class="meta">${esc(x.lang ?? x.by)}</span></li>`;

for (const l of ['fr', 'en']) {
  const t = T[l], o = l === 'fr' ? 'en' : 'fr';
  const step = (p) => `<section class="step" id="${p.slug}"><div class="text">
<p class="layer">${esc(p[l].layer)}</p><h2>${esc(p[l].name)}</h2><p>${esc(p[l].line)}</p><p>${esc(p[l].text)}</p>
<div class="acts"><a class="btn" href="${p.url}">${esc(p[l].action)}</a><a href="${t.projects + p.slug}/" aria-label="${esc(t.details + ' : ' + p[l].name)}">${t.details}</a></div></div></section>`;

  await put(t.home.slice(1) + 'index.html', shell({
    l, path: t.home, alt: T[o].home, title: t.title, desc: t.metaDesc, home: true,
    graph: [
      { '@type': 'ProfilePage', '@id': SITE + t.home + '#page', url: SITE + t.home, name: t.title, inLanguage: l, dateModified: UPDATED_AT, isPartOf: { '@id': `${SITE}/#website` }, mainEntity: { '@id': personId } },
      person(l), website(l), ...LAYERS.map((p) => project(p, l)),
      { '@type': 'FAQPage', inLanguage: l, mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
    body: `<div class="descent" data-layer="0">
<div class="rail"><div class="stage"><picture><source media="(max-aspect-ratio: 1/1), (max-width: 760px)" srcset="/assets/pile/m0.webp"><img src="/assets/pile/d0.webp" width="1600" height="950" alt=""></picture><canvas aria-hidden="true"></canvas>
<nav class="depth" aria-label="${t.layersNav}"><ol>${LAYERS.map((p) => `<li><a href="#${p.slug}"><span>${esc(p[l].layer)}</span></a></li>`).join('')}</ol></nav></div></div>
<section class="step on"><h1>${esc(t.h1)}</h1><p class="lead">${esc(t.lead)}</p><div class="acts"><a class="btn" href="${SITE}/lilos/">${t.ctaOs}</a><a href="#contact">${t.ctaMail}</a></div></section>
${LAYERS.map(step).join('\n')}
</div>
<section class="sec" id="projets"><h2>${t.more}</h2><ul class="rows">${MORE.map((x) => row(x, l)).join('')}</ul></section>
<section class="sec clients" id="clients"><h2>${t.clients}</h2><p>${esc(t.clientsLead)}</p><ul class="rows">${CLIENTS.map((x) => row(x, l)).join('')}</ul></section>
<section class="sec" id="securite"><h2>${t.security}</h2><p>${esc(t.securityLead)}</p><div class="duo">
<div><h3>${t.writeups}</h3><ul>${SECURITY.map((x) => `<li><a href="${x.url}">${x.name}</a><p>${esc(x[l])}</p></li>`).join('')}</ul></div>
<div><h3>${t.certs}</h3><ul>${CERTS.map((c) => `<li class="cert"><strong>${c.name}</strong><span>${c.org}${c.date ? ', ' + (l === 'fr' ? 'novembre 2026' : 'November 2026') : ''}</span>${c.url ? `<a href="${c.url}" aria-label="${t.verify} ${esc(c.name)}">${t.verify}</a>` : ''}</li>`).join('')}</ul></div>
</div></section>
<section class="sec faq" id="faq"><h2>${t.faqTitle}</h2><div>${t.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary><h3>${esc(q)}</h3>${plus}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>
<section class="sec contact" id="contact"><h2>${esc(t.contact)}</h2><p>${esc(t.contactLead)}</p><a class="mail" href="mailto:${EMAIL}?subject=${t.subject}">${EMAIL}</a></section>`,
  }));

  await put(t.projects.slice(1) + 'index.html', shell({
    l, path: t.projects, alt: T[o].projects, title: t.workTitle, desc: t.workDesc,
    graph: [{ '@type': 'CollectionPage', url: SITE + t.projects, inLanguage: l, name: t.nav.work, about: { '@id': personId }, hasPart: LAYERS.map((p) => ({ '@id': SITE + t.projects + p.slug + '/#project' })) }, person(l)],
    body: `<div class="page"><h1>${t.nav.work}</h1><p class="line">${esc(t.lead)}</p><ul class="rows list">${[...LAYERS.map((p) => ({ name: p[l].name, url: t.projects + p.slug + '/', lang: p.lang, [l]: p[l].line })), ...MORE].map((x) => row(x, l)).join('')}</ul></div>`,
  }));

  for (const [i, p] of LAYERS.entries()) {
    const c = p[l], next = LAYERS[(i + 1) % LAYERS.length], path = `${t.projects}${p.slug}/`;
    const date = p.date && new Date(p.date).toLocaleDateString(l === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    const facts = [[t.facts.lang, p.lang], [t.facts.os, p.os], [t.facts.version, p.version], [t.facts.date, p.version && date], [t.facts.license, p.license]].filter((f) => f[1]);
    await put(path.slice(1) + 'index.html', shell({
      l, path, alt: `${T[o].projects}${p.slug}/`, title: `${c.name}${l === 'fr' ? ' : ' : ': '}${SEO[p.slug][l]}`, desc: `${c.line} ${c.text}`.slice(0, 155).replace(/\s\S*$/, '…'),
      top: ` style="color:${PLATE[i][1]}"`,
      graph: [{ ...project(p, l), mainEntityOfPage: SITE + path }, person(l), { '@type': 'BreadcrumbList', itemListElement: [[t.nav.work, t.projects], [c.name, path]].map(([name, u], k) => ({ '@type': 'ListItem', position: k + 1, name, item: SITE + u })) }],
      body: `<article><div class="page plate" style="--plate:${PLATE[i][0]};--plate-ink:${PLATE[i][1]}"><p class="crumb"><a href="${t.projects}">${t.back}</a></p><h1>${esc(c.name)}</h1><p class="line">${esc(c.line)}</p><p>${esc(c.text)}</p>
<div class="acts"><a class="btn" href="${p.url}">${esc(c.action)}</a>${p.repo ? `<a href="${p.repo}">${t.source}</a>` : ''}${p.windows ? `<a href="${p.windows}">Microsoft Store</a>` : ''}${p.store ? `<a href="${p.store}">${t.store}</a>` : ''}</div>
<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
<div class="sec"><h2>${t.what}</h2><dl class="points">${c.points.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
${p.code ? `<div class="code"><h3>${c.codeTitle}</h3><pre tabindex="0"><code>${esc(p.code).replace(/55 aa$/, '<mark>55 aa</mark>')}</code></pre></div>` : ''}</div></article>
<a class="nextup" href="${t.projects + next.slug}/">${t.next}<strong>${esc(next[l].name)}</strong></a>`,
    }));
  }

  await put(t.legal.slice(1) + 'index.html', shell({
    l, path: t.legal, alt: T[o].legal, title: `${t.legalTitle}, Abiye Enzo`, desc: t.legalDesc,
    body: `<div class="page"><h1>${t.legalTitle}</h1><dl class="points">${t.legalBody.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><p class="list">${esc(t.updated)}</p></div>`,
  }));
}
const nf = T.fr;
await put('404.html', shell({ l: 'fr', path: '/404.html', alt: '/en/', title: nf.nf, desc: nf.nfText, noindex: true, body: `<div class="page"><h1>${nf.nf}</h1><p class="line">${nf.nfText}</p><p lang="en">${T.en.nf}</p><div class="acts"><a class="btn" href="/">${nf.nfCta}</a><a href="/en/" lang="en">${T.en.nfCta}</a></div></div>` }));

await put('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" rx="2.5" fill="#0c3f5c"/><path transform="translate(2 3.8) scale(1.2)" fill="#fff" fill-rule="evenodd" d="${d}"/></svg>`);
await put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(({ l, path, alt }) => `<url><loc>${SITE + path}</loc><lastmod>${UPDATED}</lastmod><xhtml:link rel="alternate" hreflang="${l}" href="${SITE + path}"/><xhtml:link rel="alternate" hreflang="${l === 'fr' ? 'en' : 'fr'}" href="${SITE + alt}"/></url>`).join('\n')}
</urlset>
`);
await put('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\nSitemap: ${SITE}/easy-language/sitemap.xml\n`);
await put('.well-known/security.txt', `Contact: mailto:${EMAIL}\nExpires: 2027-12-23T00:00:00.000Z\nPreferred-Languages: fr, en\nCanonical: ${SITE}/.well-known/security.txt\n`);
await put('.nojekyll', '');
await put('site.webmanifest', JSON.stringify({ name: 'Abiye Enzo', short_name: 'Abiye Enzo', description: nf.desc, lang: 'fr', start_url: '/', display: 'browser', background_color: '#dce6eb', theme_color: '#dce6eb', icons: [192, 512].map((s) => ({ src: `/assets/images/icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' })) }, null, 2));

const e = T.en, f = T.fr;
await put('llms.txt', `# Abiye Enzo

> ${e.desc}

Full name: ${FULL_NAME}. Handles: abiyeenzo, abiye_enzo. CEO and founder of TechBros.Space (Douala, Cameroon). Works in French and English. Contact: ${EMAIL}.

## Projects

${LAYERS.map((p) => `- [${p.en.name}](${SITE}${e.projects}${p.slug}/): ${p.en.line}`).join('\n')}
${MORE.map((p) => `- [${p.name}](${p.url}): ${p.en}`).join('\n')}

## Profiles

${PROFILES.map(([n, u]) => `- [${n}](${u})`).join('\n')}

## Optional

- [Full text](${SITE}/llms-full.txt)
- [Version française](${SITE}/)
`);
await put('llms-full.txt', [e, f].map((t, k) => {
  const l = k ? 'fr' : 'en';
  return `# Abiye Enzo (${l})\n\n${t.desc}\n\n${t.faq.map(([q, a]) => `## ${q}\n\n${a}`).join('\n\n')}\n\n${LAYERS.map((p) => `## ${p[l].name}\n\n${p[l].line} ${p[l].text}\n\n${p[l].points.map((x) => `- ${x[0]}: ${x[1]}`).join('\n')}\n\n${[p.url, p.repo].filter(Boolean).join('\n')}`).join('\n\n')}\n\n## ${t.clients}\n\n${t.clientsLead}\n\n${CLIENTS.map((c) => `- ${c.name} (${c.by}): ${c[l]}`).join('\n')}\n\n## ${t.certs}\n\n${CERTS.map((c) => `- ${c.name}, ${c.org}${c.url ? ': ' + c.url : ''}`).join('\n')}\n`;
}).join('\n---\n\n'));
console.log(`${pages.length} pages dans ${OUT}/`);
