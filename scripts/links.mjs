// Vérifie les liens externes publiés. À lancer avant de remettre l'adresse d'un projet client.
import { readFileSync } from 'node:fs';

const text = readFileSync('dist/llms-full.txt', 'utf8') + readFileSync('dist/index.html', 'utf8');
const urls = [...new Set(text.match(/https:\/\/[^\s"<)\\]+/g))].filter((u) => !/schema\.org|abiyeenzo\.github\.io\/(?!lilos|easy-language)/.test(u));
const bad = [];
const test = async (u, retry = true) => {
  try {
    const r = await fetch(u, { signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 link-check' } });
    // certains sites refusent les robots sans que le lien soit mort
    if (!r.ok && ![403, 429, 999].includes(r.status)) bad.push(`${r.status} ${u}`);
  } catch (e) { if (retry) await test(u, false); else bad.push(`${e.name} ${u}`); }
};
const queue = [...urls];
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) await test(queue.pop()); }));
console.log(bad.length ? bad.join('\n') : `${urls.length} liens externes répondent`);
