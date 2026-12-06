// Renders the 1024x1024 editorial edition via local headless Chrome into entry.png
// and produces a 300x300 legibility preview outside the repo for visual inspection.
import { writeFileSync, statSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { createRequire } from 'node:module';
import { buildEditionHtml } from '../src/buildHtml.mjs';

const require = createRequire(import.meta.url);
const playwrightPath = process.env.PLAYWRIGHT_MODULE ?? 'playwright-core';
const { chromium } = require(playwrightPath);

const repoRoot = resolve(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const outPng = resolve(repoRoot, 'entry.png');
const previewDir = resolve(repoRoot, '..', 'previews');
mkdirSync(previewDir, { recursive: true });
const out300 = resolve(previewDir, 'preview-300px.png');
const outHtml = resolve(previewDir, 'edition.html');

const html = buildEditionHtml();
writeFileSync(outHtml, html, 'utf8');

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu-sandbox'],
});

try {
  // 1. Render exact 1024x1024 crisp PNG
  const page = await browser.newPage({
    viewport: { width: 1024, height: 1024 },
    deviceScaleFactor: 1,
  });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);

  // Measure overflow/clipping of every text element
  const audit = await page.evaluate(() => {
    const sheet = document.querySelector('.sheet');
    const sheetRect = sheet.getBoundingClientRect();
    const clips = [];
    for (const el of document.querySelectorAll('.headline, .deck, .ticker, .card, .gulf-card')) {
      const r = el.getBoundingClientRect();
      if (r.bottom > sheetRect.bottom + 0.5 || r.right > sheetRect.right + 0.5) {
        clips.push({ cls: el.className, bottom: Math.round(r.bottom), right: Math.round(r.right) });
      }
      if (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2) {
        clips.push({
          cls: el.className,
          text: el.textContent.trim().slice(0, 48),
          sw: el.scrollWidth,
          cw: el.clientWidth,
          sh: el.scrollHeight,
          ch: el.clientHeight,
        });
      }
    }
    const footer = document.querySelector('.ticker').getBoundingClientRect();
    return { clips, footerBottom: Math.round(footer.bottom), sheetHeight: Math.round(sheetRect.height) };
  });

  await page.screenshot({ path: outPng, type: 'png', clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  const pngSize = statSync(outPng).size;

  // If PNG exceeds 1 MiB, also test high-quality JPEG (remember RULES: PNG or JPEG named entry.png)
  console.log('PNG bytes:', pngSize, '(limit 1048576)', pngSize <= 1048576 ? 'OK' : 'OVER');
  console.log('Layout audit:', JSON.stringify(audit));

  // 2. Render simulated 300x300 thumbnail using the exact entry.png bytes
  const b64 = (await import('node:fs')).readFileSync(outPng).toString('base64');
  const thumbPage = await browser.newPage({
    viewport: { width: 300, height: 300 },
    deviceScaleFactor: 1,
  });
  await thumbPage.setContent(
    `<!DOCTYPE html><html><body style="margin:0;overflow:hidden"><img src="data:image/png;base64,${b64}" width="300" height="300" style="display:block;image-rendering:auto"/></body></html>`,
    { waitUntil: 'load' }
  );
  await thumbPage.screenshot({ path: out300, type: 'png' });
  console.log('Saved 1024px ->', outPng);
  console.log('Saved 300px  ->', out300);
} finally {
  await browser.close();
}
