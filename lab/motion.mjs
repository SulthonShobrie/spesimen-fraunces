import { chromium } from 'playwright-core';

/* Apakah tiap bagian yang dipin benar-benar bergerak dari p=0 ke p≈0,95?
   Persen piksel dipakai sebagai petunjuk kasar (latar ikut berubah warna antar
   bagian, jadi angkanya tidak bisa jadi ambang), dan transform tiap stage
   dipakai sebagai bukti: bagian yang diam akan melaporkan translate 0 px dan
   scale 1,0 di kedua titik. */

const EXE = process.env.SCROLLCRAFT_CHROME || 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe';
const URL = process.argv[2] || 'http://localhost:4500';
const browser = await chromium.launch({ executablePath: EXE, headless: true });

async function shot(page, y) {
  await page.evaluate((v) => scrollTo(0, v), y);
  await page.waitForTimeout(600);
  return page.screenshot();
}

async function pctDiff(page, a, b) {
  return page.evaluate(async ([aUrl, bUrl]) => {
    const load = (u) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = u; });
    const [ia, ib] = await Promise.all([load(aUrl), load(bUrl)]);
    const c = document.createElement('canvas');
    c.width = ia.width; c.height = ia.height;
    const x = c.getContext('2d');
    x.drawImage(ia, 0, 0);
    const da = x.getImageData(0, 0, c.width, c.height).data;
    x.clearRect(0, 0, c.width, c.height);
    x.drawImage(ib, 0, 0);
    const db = x.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 0; i < da.length; i += 4) {
      if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 24) n++;
    }
    return (n / (da.length / 4)) * 100;
  }, ['data:image/png;base64,' + a.toString('base64'), 'data:image/png;base64,' + b.toString('base64')]);
}

async function stageShift(page) {
  return page.evaluate(() => {
    const out = {};
    for (const sel of ['.hero__center', '.cuts__pair', '.axis__word']) {
      const el = document.querySelector(sel);
      const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      out[sel] = { y: Math.round(m.m42), scale: +m.a.toFixed(3) };
    }
    return out;
  });
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(URL, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(600);

const acts = await page.evaluate(() => [...document.querySelectorAll('[data-sc-act]')].map((el) => {
  const r = el.getBoundingClientRect();
  return { kind: el.getAttribute('data-sc-act'), top: r.top + scrollY, h: r.height };
}));

const pinned = [];
for (let i = 0; i < acts.length; i++) {
  const a = acts[i];
  const lo = a.top + Math.max(0, (a.h - 900) * 0.02);
  const hi = a.top + Math.max(0, (a.h - 900) * 0.95);
  const before = await stageShift(page);
  const p = await pctDiff(page, await shot(page, lo), await shot(page, hi));
  const after = await stageShift(page);
  console.log(`act ${i + 1} (${a.kind}, ${(a.h / 900).toFixed(1)} layar): ${p.toFixed(1)}% piksel berubah`);
  if (a.kind === 'pin') {
    let actMoved = false;
    for (const k of Object.keys(before)) {
      const dy = Math.abs(after[k].y - before[k].y);
      const ds = Math.abs(after[k].scale - before[k].scale);
      if (dy || ds) console.log(`   ${k}: naik ${dy} px, skala ${before[k].scale} → ${after[k].scale}`);
      if (dy >= 20 || ds >= 0.02) actMoved = true;
    }
    pinned.push(actMoved);
  }
}

// reduced motion: pinned stages must not transform at all
const rm = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
await rm.goto(URL, { waitUntil: 'networkidle' });
await rm.waitForTimeout(500);
const rmShift = await stageShift(rm);
const rmStill = Object.values(rmShift).every((v) => v.y === 0 && v.scale === 1);
console.log('reduced motion:', JSON.stringify(rmShift), rmStill ? '(diam, benar)' : '(masih bergerak, salah)');

console.log('errors:', errors);
const moved = pinned.filter(Boolean).length;
console.log(moved === pinned.length && rmStill ? 'LULUS' : 'GAGAL',
  `— ${moved}/${pinned.length} stage dipin bergerak, reduced motion ${rmStill ? 'diam' : 'bergerak'}`);
await browser.close();
