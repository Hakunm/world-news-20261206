// Renders the 1024x1024 museum-grade illustrated broadsheet via local headless Chrome into entry.png
// and writes full-resolution + 300x300 thumbnail audit previews outside the repo.
import { writeFileSync, readFileSync, statSync, mkdirSync, copyFileSync } from 'node:fs';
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
const auditDir = process.env.AUDIT_OUT_DIR || '';

const html = buildEditionHtml();
writeFileSync(outHtml, html, 'utf8');

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu-sandbox'],
});

try {
  // 1. Render exact 1024x1024 PNG (or high-quality JPEG if lossless PNG exceeds 1 MiB)
  const page = await browser.newPage({
    viewport: { width: 1024, height: 1024 },
    deviceScaleFactor: 1,
  });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);

  const audit = await page.evaluate(() => {
    const artNodes = document.querySelectorAll('svg[data-art], canvas[data-art]');
    const renderedCount = artNodes.length;
    const sheet = document.querySelector('.page') || document.querySelector('.sheet');
    const sheetRect = sheet.getBoundingClientRect();
    const clips = [];
    for (const el of document.querySelectorAll('.headline, .deck, .why, .idx-row, .audit-bar, .mast-ribbon, .num-lbl, .lead-card, .colead-card, .sub-card, .lower-band')) {
      const r = el.getBoundingClientRect();
      if (r.bottom > sheetRect.bottom + 0.5 || r.right > sheetRect.right + 0.5) {
        clips.push({
          kind: 'bounds',
          cls: el.className,
          bottom: Math.round(r.bottom),
          right: Math.round(r.right),
        });
      }
      if (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2) {
        clips.push({
          kind: 'overflow',
          cls: el.className,
          text: el.textContent.trim().slice(0, 56),
          sw: el.scrollWidth,
          cw: el.clientWidth,
          sh: el.scrollHeight,
          ch: el.clientHeight,
        });
      }
    }
    const bottomEl = document.querySelector('.footer-band') || document.querySelector('.ledger-wrap');
    const bottomRect = bottomEl.getBoundingClientRect();
    const aspects = [];
    for (const c of artNodes) {
      const r = c.getBoundingClientRect();
      let natRatio = r.width / r.height;
      if (c.tagName.toLowerCase() === 'svg') {
        const vb = (c.getAttribute('viewBox') || '').split(/\s+/).map(Number);
        if (vb.length === 4 && vb[3] > 0) natRatio = vb[2] / vb[3];
      } else if (c.height > 0) {
        natRatio = c.width / c.height;
      }
      aspects.push({
        slot: c.getAttribute('data-art'),
        css: `${Math.round(r.width)}x${Math.round(r.height)}`,
        ratioDiffPct: Math.round(Math.abs(natRatio / (r.width / r.height) - 1) * 100),
      });
    }
    return {
      renderedCount,
      clips,
      bottomEdge: Math.round(bottomRect.bottom),
      sheetHeight: Math.round(sheetRect.height),
      aspects,
    };
  });

  await page.screenshot({ path: outPng, type: 'png', clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  let finalBytes = statSync(outPng).size;
  let mime = 'image/png';

  // RULES.txt allows PNG or JPEG named entry.png up to 1,048,576 bytes (1 MiB)
  if (finalBytes > 1_048_576) {
    console.log(`Lossless PNG is ${finalBytes} bytes (> 1 MiB); encoding high-quality JPEG (q=94) as entry.png...`);
    await page.screenshot({
      path: outPng,
      type: 'jpeg',
      quality: 94,
      clip: { x: 0, y: 0, width: 1024, height: 1024 },
    });
    finalBytes = statSync(outPng).size;
    mime = 'image/jpeg';
  }

  console.log('Format:', mime, '| Bytes:', finalBytes, '(limit 1048576)', finalBytes <= 1_048_576 ? 'OK' : 'OVER');
  console.log('Layout audit:', JSON.stringify(audit));

  // 2. Render simulated 300x300 thumbnail using exact entry.png bytes
  const b64 = readFileSync(outPng).toString('base64');
  const thumbPage = await browser.newPage({
    viewport: { width: 300, height: 300 },
    deviceScaleFactor: 1,
  });
  await thumbPage.setContent(
    `<!DOCTYPE html><html><body style="margin:0;overflow:hidden"><img src="data:${mime};base64,${b64}" width="300" height="300" style="display:block;image-rendering:auto"/></body></html>`,
    { waitUntil: 'load' }
  );
  await thumbPage.screenshot({ path: out300, type: 'png' });

  // Also save full PNG + 300px thumbnail to auditDir if requested
  if (auditDir) {
    mkdirSync(auditDir, { recursive: true });
    const prefix = process.env.AUDIT_PREFIX || 'v11';
    const fullAuditPng = resolve(auditDir, `${prefix}-full.png`);
    const thumbAuditPng = resolve(auditDir, `${prefix}-300px.png`);
    await page.screenshot({ path: fullAuditPng, type: 'png', clip: { x: 0, y: 0, width: 1024, height: 1024 } });
    copyFileSync(out300, thumbAuditPng);
    console.log('Saved audit full  ->', fullAuditPng);
    console.log('Saved audit 300px ->', thumbAuditPng);
  }

  console.log('Saved 1024px ->', outPng);
  console.log('Saved 300px  ->', out300);
} finally {
  await browser.close();
}
