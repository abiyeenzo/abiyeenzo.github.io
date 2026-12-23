// Rend les images fixes de la pile (repli sans 3D) et les vignettes de partage.
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { serve } from './serve.mjs';

const only = process.argv[2];
const server = await serve(4170 + (only === 'm' ? 1 : only === 'og' ? 2 : 0));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? '/usr/bin/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await mkdir('src/static/assets/pile', { recursive: true });
const open = async (viewport, scale, path) => {
  const page = await browser.newPage({ viewport, deviceScaleFactor: scale, reducedMotion: 'reduce' });
  page.setDefaultTimeout(240000);
  page.on('pageerror', (e) => console.error(e.message));
  await page.goto(`${base}${path}?rendu`);
  await page.waitForSelector('.ready', { timeout: 240000 });
  return page;
};
const jump = (page, i) => page.evaluate((k) => { const e = document.querySelectorAll('.step')[k]; scrollTo(0, k ? e.offsetTop + innerHeight * .3 : 0); }, i);

for (const [k, vp, scale] of [['d', { width: 1200, height: 712 }, 1.34], ['m', { width: 390, height: 780 }, 1.6]]) {
  if (only && only !== k) continue;
  const page = await open(vp, scale, '/');
  await page.addStyleTag({ content: '.step,.depth,.top,.stage img{visibility:hidden!important}html,body,.descent{background:none!important}' });
  for (let i = 0; i < 6; i++) {
    await jump(page, i); await page.waitForTimeout(3500);
    const data = await page.evaluate(() => document.querySelector('canvas').toDataURL('image/webp', .84));
    const { writeFile } = await import('node:fs/promises');
    await writeFile(`src/static/assets/pile/${k}${i}.webp`, Buffer.from(data.split(',')[1], 'base64'));
  }
}
if (!only || only === 'og') for (const l of ['fr', 'en']) {
  const page = await open({ width: 1200, height: 630 }, 1, l === 'fr' ? '/' : '/en/');
  await page.addStyleTag({ content: '.top nav,.top>a:last-child,.acts,.lead{display:none!important}.step{padding-block:0!important;min-height:630px!important}h1{font-size:3.5rem!important}' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `src/static/assets/og-${l}.jpg`, quality: 86, type: 'jpeg' });
}
await browser.close(); server.close();
