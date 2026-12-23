import { CanvasTexture, SRGBColorSpace } from 'three';

// Dessin gravé sur chaque plaque : un vrai morceau de la couche qu'elle représente.
const W = 1280, H = 896;
const rand = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const sans = (px, w = 600) => `${w} ${px}px Archivo, sans-serif`;
const mono = (px) => `600 ${px}px ui-monospace, Consolas, "DejaVu Sans Mono", monospace`;

const draw = {
  interface(c) {
    c.fillStyle = '#eef4f7'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#cfdee6';
    for (let x = 0; x < W; x += 32) for (let y = 0; y < H; y += 32) c.fillRect(x, y, 3, 3);
    c.lineWidth = 10; c.strokeStyle = '#1f7fb5';
    c.strokeRect(700, 40, 520, 120); c.strokeRect(700, 730, 520, 120);
    c.fillStyle = '#1f7fb5'; c.fillRect(720, 60, 300, 80); c.fillRect(720, 750, 190, 80);
    c.fillStyle = '#c4703a'; c.beginPath(); c.arc(1160, 100, 34, 0, 7); c.fill();
    c.fillStyle = '#0b3a55';
    for (let i = 0; i < 4; i++) c.fillRect(870, 385 + i * 34, 300 - i * 55, 16);
  },
  application(c) {
    c.fillStyle = '#1b78ad'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#ffffff'; c.font = sans(150, 700);
    ['287 082', '359 152', '969 429', '338 314', '254 676', '162 583'].forEach((s, i) => {
      c.globalAlpha = i % 2 ? .28 : .95; c.fillText(s, 40 + (i % 2) * 640, 160 + i * 146);
      c.fillText(s, 680 - (i % 2) * 640, 160 + i * 146);
    });
    c.globalAlpha = 1;
  },
  reseau(c) {
    c.fillStyle = '#0c3f5c'; c.fillRect(0, 0, W, H);
    const r = rand(77), n = Array.from({ length: 70 }, () => [r() * W, r() * H]);
    c.strokeStyle = '#5fb4dc'; c.lineWidth = 3;
    n.forEach((a, i) => n.slice(i + 1).forEach((b) => {
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 170) { c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
    }));
    n.forEach((a, i) => { c.fillStyle = i % 9 ? '#d6eefb' : '#e08a4f'; c.beginPath(); c.arc(a[0], a[1], i % 9 ? 10 : 18, 0, 7); c.fill(); });
    c.font = mono(30); c.fillStyle = '#9fd3ee';
    n.forEach((a, i) => { if (i % 4 === 0) c.fillText(['22', '53', '80', '443', '3306', '8080'][(i / 4) % 6 | 0], a[0] + 18, a[1] - 14); });
  },
  langage(c) {
    c.fillStyle = '#d3dee4'; c.fillRect(0, 0, W, H);
    const code = ['fonction fibonacci(n):', '    si n <= 1 alors:', '        retourne n', '    retourne fibonacci(n - 1)', '', 'pour i de 0 jusqua 10 alors:', '    affiche fibonacci(i)', ''];
    c.font = mono(40);
    for (let y = 0; y < 17; y++) for (let x = 0; x < 2; x++) {
      const s = code[(y + x * 3) % code.length];
      c.fillStyle = /retourne|si |pour/.test(s) ? '#0a5f94' : '#0a2a3d'; c.fillText(s, 20 + x * 690, 44 + y * 54);
    }
  },
  noyau(c) {
    c.fillStyle = '#b06a3b'; c.fillRect(0, 0, W, H);
    const r = rand(5);
    c.strokeStyle = '#f0b98d'; c.lineWidth = 7; c.lineJoin = 'round';
    for (let i = 0; i < 46; i++) {
      let x = (r() * 20 | 0) * 64, y = (r() * 14 | 0) * 64; c.beginPath(); c.moveTo(x, y);
      for (let k = 0; k < 4; k++) { const d = (1 + r() * 3 | 0) * 64 * (r() > .5 ? 1 : -1); if (k % 2) y += d; else x += d; c.lineTo(x, y); }
      c.stroke(); c.fillStyle = '#5a2c12'; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); c.stroke();
    }
    c.font = mono(38); c.fillStyle = '#2f1406';
    ['fa 31 c0 8e d8 8e c0 8e', 'd0 bc 00 7c fb 88 16 dd', '7c b8 03 00 cd 10 be e0', '00 00 00 00 00 00 55 aa'].forEach((s, i) => { c.fillText(s, 690, 60 + i * 44); c.fillText(s, 690, 740 + i * 44); });
  },
};

export function face(name) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  draw[name](cv.getContext('2d'));
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  t.repeat.set(1 / 10, 1 / 7); // les UV d'une extrusion sont les coordonnées du contour
  return t;
}
