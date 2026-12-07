// Builds the 1024x1024 V11 Pulitzer-Grade Asymmetric Broadsheet for Sunday, 6 December 2026:
// Monumental date masthead + Accent-Coded 6-KPI Bar + Commanding Lead Story Centerpiece & Wider Co-Leads
// + Taller 2x4 Painterly Gallery + Sunlit Robinson Atlas with Verification Bar & 22 Dispatches + Date Audit.
import { EDITION, CERTAINTY, STORIES, SECONDARY_DOTS, INDEX_LEFT, INDEX_RIGHT } from './stories.mjs';
import { getCanvasArtScript } from './canvasArt.mjs';

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function certPill(certKey) {
  const c = CERTAINTY[certKey] || CERTAINTY.CONFIRMED;
  return `<span class="cert-pill" style="background:${c.bg}">${esc(c.label)}</span>`;
}

function leadCard(story, canvasW, canvasH) {
  return `
    <article class="lead-card" style="border-top:3.5px solid ${story.accent}">
      <div class="card-head lead-head">
        <span class="card-loc"><span class="num-dot" style="background:${story.accent}">${story.id}</span>${esc(story.region)} <span class="lead-tag">· TOP STORY</span></span>
        ${certPill(story.certainty)}
      </div>
      <div class="lead-title-wrap">
        <h2 class="headline lead-headline">${esc(story.headline)}</h2>
      </div>
      <div class="art-wrap lead-art">
        <canvas data-art="${story.slot}" width="${canvasW}" height="${canvasH}"></canvas>
      </div>
      <div class="lead-body">
        <p class="deck">${esc(story.deck)}</p>
        <div class="lead-foot">
          <p class="why"><strong>WHY IT MATTERS</strong> ${esc(story.why)}</p>
          <div class="src-line">${esc(story.source)}</div>
        </div>
      </div>
    </article>`;
}

function coLeadCard(story, canvasW, canvasH) {
  return `
    <article class="colead-card" style="border-top:2.5px solid ${story.accent}">
      <div class="card-head small">
        <span class="card-loc"><span class="num-dot small" style="background:${story.accent}">${story.id}</span>${esc(story.region)}</span>
        ${certPill(story.certainty)}
      </div>
      <div class="colead-inner">
        <div class="art-wrap colead-art">
          <canvas data-art="${story.slot}" width="${canvasW}" height="${canvasH}"></canvas>
        </div>
        <div class="colead-body">
          <h3 class="headline">${esc(story.headline)}</h3>
          <p class="deck">${esc(story.deck)}</p>
          <div class="src-line">${esc(story.source)}</div>
        </div>
      </div>
    </article>`;
}

function subCard(story, canvasW, canvasH) {
  return `
    <article class="sub-card" style="border-top:2.5px solid ${story.accent}">
      <div class="card-head small">
        <span class="card-loc"><span class="num-dot small" style="background:${story.accent}">${story.id}</span>${esc(story.region)}</span>
        ${certPill(story.certainty)}
      </div>
      <div class="art-wrap sub-art">
        <canvas data-art="${story.slot}" width="${canvasW}" height="${canvasH}"></canvas>
      </div>
      <div class="sub-body">
        <h3 class="headline">${esc(story.headline)}</h3>
        <p class="deck">${esc(story.deck)}</p>
        <div class="src-line">${esc(story.source)}</div>
      </div>
    </article>`;
}

function indexRow(item) {
  const c = CERTAINTY[item.cert] || CERTAINTY.CONFIRMED;
  return `<div class="idx-row"><span class="idx-sq" style="background:${c.bg}"></span><span class="idx-num">${item.num}</span><strong class="idx-loc">${esc(item.loc)}</strong> ${esc(item.text)} <span class="idx-src">(${esc(item.src)})</span></div>`;
}

export function buildEditionHtml() {
  const heroes = STORIES.filter((s) => s.tier === 'hero');
  const lead = heroes[0];
  const coLeads = heroes.slice(1);
  const mid = STORIES.filter((s) => s.tier === 'mid');
  const bot = STORIES.filter((s) => s.tier === 'bot');

  const allPins = [];
  for (const s of STORIES) {
    for (const p of s.mapPins) allPins.push(p);
  }
  for (const d of SECONDARY_DOTS) allPins.push(d);

  // Exact 1:1 aspect-matched 2.4x–3.25x SSAA canvas dimensions (0% distortion on all 12!)
  const heroDims = {
    hero: [1344, 370],
    gulf: [548, 324],
    ukraine: [548, 324],
  };
  const subDims = {
    boj: [790, 260],
    congo: [790, 260],
    americas: [790, 260],
    bondi: [790, 260],
    seoul: [790, 260],
    transnet: [790, 260],
    ai: [790, 260],
    sport: [790, 260],
  };

  // Match KPI cell accent color to the referenced story (or navy for dispatch #14)
  const storyAccentById = new Map(STORIES.map((s) => [String(s.id), s.accent]));
  const numbersHtml = EDITION.numbers
    .map((n) => {
      const col = storyAccentById.get(String(n.pin)) || '#184A7E';
      return `
      <div class="num-cell" style="border-top:2.5px solid ${col}">
        <div class="num-top"><span class="num-val">${esc(n.val)}</span><span class="num-ref" style="background:${col}">${esc(n.pin)}</span></div>
        <div class="num-lbl">${esc(n.label)}</div>
      </div>`;
    })
    .join('');

  const ribbonParts = EDITION.subRibbon
    .split(' · ')
    .map((item) => `<span>${esc(item)}</span>`)
    .join('<span class="rib-sep">◆</span>');

  const legendHtml = Object.values(CERTAINTY)
    .map(
      (c) =>
        `<span class="leg-item"><span class="cert-pill" style="background:${c.bg}">${esc(c.label)}</span> ${esc(c.desc)}</span>`
    )
    .join('');

  const allCerts = [
    ...STORIES.map((s) => s.certainty),
    ...INDEX_LEFT.map((i) => i.cert),
    ...INDEX_RIGHT.map((i) => i.cert),
  ];
  const certCounts = Object.keys(CERTAINTY).map((k) => ({
    key: k,
    bg: CERTAINTY[k].bg,
    label: k[0] + k.slice(1).toLowerCase(),
    n: allCerts.filter((x) => x === k).length,
  }));
  const certBarSegs = certCounts
    .map((c) => `<span style="flex:${c.n};background:${c.bg}"></span>`)
    .join('');
  const certSummary = certCounts
    .map(
      (c) =>
        `<span class="cs-chip"><span class="cs-dot" style="background:${c.bg}"></span>${c.n} ${c.label}</span>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${esc(EDITION.dateTitle)} — The World in One Day</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F6F1E6;
    color: #131922;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    background: #F8F3E8;
  }

  /* BAND 0: MONUMENTAL DATE-FIRST BROADSHEET MASTHEAD */
  .mast {
    background: linear-gradient(180deg, #0B192E 0%, #152B49 100%);
    color: #FCF9F0;
    padding: 6px 14px 5px 14px;
    border-bottom: 3px solid #B82920;
  }
  .mast-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .mast-eyebrow {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 700;
    letter-spacing: 1.35px;
    color: #F6CC6E;
    text-transform: uppercase;
    margin-bottom: 1px;
  }
  .mast-date {
    font-family: "Sitka Banner", Georgia, serif;
    font-size: 48px;
    font-weight: 700;
    line-height: 0.91;
    letter-spacing: 0.25px;
    color: #FFFFFF;
  }
  .mast-right {
    text-align: right;
    flex-shrink: 0;
  }
  .mast-count {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 29px;
    font-weight: 700;
    line-height: 0.98;
    color: #FAD67A;
  }
  .mast-count-sub {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 600;
    letter-spacing: 0.7px;
    color: #D0DFEE;
    margin-top: 2px;
    text-transform: uppercase;
  }
  .mast-ribbon {
    margin-top: 3.5px;
    padding-top: 3.5px;
    border-top: 1px solid rgba(244,201,107,0.30);
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11px;
    font-weight: 600;
    color: #EAF2FA;
    display: flex;
    align-items: center;
    justify-content: space-between;
    white-space: nowrap;
    overflow: hidden;
  }
  .rib-sep {
    color: #F4C96B;
    font-size: 7.5px;
    opacity: 0.85;
  }

  /* BAND 1: ACCENT-CODED 6 DECEMBER IN NUMBERS KPI BAR */
  .numbers-bar {
    display: grid;
    grid-template-columns: 82px repeat(6, 1fr);
    align-items: stretch;
    background: #FFFFFF;
    margin: 4.5px 12px 4.5px 12px;
    border: 1px solid #C6BCA4;
    border-radius: 2.5px;
    overflow: hidden;
    box-shadow: 0 1px 2px rgba(14,24,42,0.06);
  }
  .num-title {
    background: linear-gradient(180deg, #C22C22 0%, #9E2018 100%);
    color: #FFFBF0;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.08;
    letter-spacing: 0.55px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 3px 6px;
  }
  .num-cell {
    padding: 2.5px 7px 3px 7px;
    border-left: 1px solid #DFD6C2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: #FFFFFF;
  }
  .num-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .num-val {
    font-family: "Georgia", "Sitka Display", serif;
    font-size: 21px;
    font-weight: 700;
    line-height: 1.02;
    letter-spacing: -0.35px;
    color: #0D1420;
    font-variant-numeric: lining-nums;
  }
  .num-ref {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    color: #FFFDF8;
    font-family: "Bahnschrift", Arial, sans-serif;
    font-size: 8.6px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .num-lbl {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.7px;
    font-weight: 600;
    line-height: 1.15;
    color: #2B3544;
    white-space: nowrap;
    margin-top: 1px;
  }

  /* CONTENT BODY */
  .body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0 12px 4px 12px;
    min-height: 0;
  }

  /* UNOBSTRUCTED EDITORIAL CARD HEADER BAR */
  .card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    padding: 2px 7px;
    background: #F5EFE2;
    border-bottom: 1px solid #DDD3BC;
  }
  .card-head.small {
    padding: 1.8px 5px;
  }
  .card-loc {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 700;
    letter-spacing: 0.45px;
    color: #162130;
    white-space: nowrap;
  }
  .lead-tag {
    color: #B42820;
    font-weight: 700;
  }
  .card-head.small .card-loc {
    font-size: 9px;
    gap: 3.5px;
  }
  .num-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14.5px;
    height: 14.5px;
    border-radius: 50%;
    color: #FFFDF8;
    font-size: 9.2px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .num-dot.small {
    width: 13px;
    height: 13px;
    font-size: 8.5px;
  }
  .cert-pill {
    display: inline-block;
    color: #FFFDF8;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.1px;
    font-weight: 700;
    letter-spacing: 0.48px;
    padding: 1.5px 4.5px;
    border-radius: 2px;
    line-height: 1.04;
    flex-shrink: 0;
  }

  /* BAND 2: ASYMMETRIC COMMANDING BROADSHEET HERO STAGE */
  .hero-stage {
    display: grid;
    grid-template-columns: 554px 1fr;
    gap: 7px;
    height: 274px;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1px solid #C4B9A0;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 2px rgba(14,24,42,0.06);
  }
  .lead-title-wrap {
    padding: 4px 8px 3px 8px;
    background: #FFFFFF;
  }
  .lead-headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 20.6px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.2px;
    color: #0B111C;
    white-space: nowrap;
  }
  .art-wrap {
    width: 100%;
    overflow: hidden;
    background: #142238;
  }
  .lead-art {
    height: 154px;
    border-top: 1px solid #DDD3BC;
    border-bottom: 1px solid #DDD3BC;
  }
  .art-wrap canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .lead-body {
    padding: 4px 8px 4px 8px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 1;
  }
  .lead-body .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 10.25px;
    line-height: 1.22;
    color: #1D2532;
  }
  .lead-foot {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 7px;
  }
  .lead-foot .why {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.2px;
    line-height: 1.15;
    color: #18212F;
    background: #F6F0E2;
    border-left: 2.5px solid #B82920;
    padding: 2px 5px;
    white-space: nowrap;
    overflow: hidden;
    flex: 1;
  }
  .lead-foot .why strong {
    color: #9E2018;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.8px;
    letter-spacing: 0.35px;
  }

  /* STACKED CO-LEADS (#2 & #3) */
  .colead-col {
    display: grid;
    grid-template-rows: 1fr 1fr;
    gap: 6px;
  }
  .colead-card {
    background: #FFFFFF;
    border: 1px solid #C4B9A0;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 2px rgba(14,24,42,0.06);
  }
  .colead-inner {
    display: grid;
    grid-template-columns: 192px 1fr;
    flex: 1;
    min-height: 0;
  }
  .colead-art {
    height: 100%;
    border-right: 1px solid #DDD3BC;
  }
  .colead-body {
    padding: 4px 7px 3.5px 7px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .colead-body .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 14.5px;
    font-weight: 700;
    line-height: 1.07;
    color: #0D131E;
  }
  .colead-body .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.65px;
    line-height: 1.18;
    color: #232C39;
  }
  .src-line {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 8.75px;
    color: #556070;
    margin-top: auto;
    white-space: nowrap;
  }

  /* BAND 3: 2x4 TALLER PAINTERLY SECONDARY GALLERY */
  .sub-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 7px;
  }
  .sub-card {
    background: #FFFFFF;
    border: 1px solid #C4B9A0;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 2px rgba(14,24,42,0.05);
  }
  .sub-art {
    height: 81px;
    border-bottom: 1px solid #D4CBB4;
  }
  .sub-body {
    padding: 3.5px 6px 3px 6px;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
    flex: 1;
  }
  .sub-body .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 13.8px;
    font-weight: 700;
    line-height: 1.07;
    color: #0D131E;
  }
  .sub-body .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.65px;
    line-height: 1.16;
    color: #252E3B;
  }

  /* BAND 4: SUNLIT ROBINSON ATLAS + 22 SPACIOUS SINGLE-LINE DISPATCHES */
  .lower-band {
    display: grid;
    grid-template-columns: 236px 1fr;
    gap: 8px;
    background: #FFFFFF;
    border: 1px solid #C4B9A0;
    border-radius: 3px;
    padding: 4px 7px;
    flex: 1;
    min-height: 0;
    box-shadow: 0 1px 2px rgba(14,24,42,0.05);
  }
  .atlas-side {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    border-right: 1px solid #D8CEB8;
    padding-right: 7px;
  }
  .band-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.9px;
    font-weight: 700;
    letter-spacing: 0.6px;
    color: #9E2018;
    border-bottom: 1.2px solid #D8CEB8;
    padding-bottom: 1.5px;
    text-transform: uppercase;
  }
  .band-head-sub {
    color: #525C6B;
    font-size: 8.9px;
    font-weight: 600;
  }
  .atlas-frame {
    flex: 0 0 124px;
    height: 124px;
    border: 1px solid #89A3B8;
    border-radius: 2px;
    overflow: hidden;
    background: #C5E1F0;
  }
  .atlas-frame canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .atlas-cap {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.3px;
    color: #465060;
    text-align: center;
    text-transform: uppercase;
  }
  .cert-mix-box {
    background: #F8F3E8;
    border: 1px solid #DCD2BC;
    border-radius: 2px;
    padding: 2.5px 5.5px;
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .cert-bar {
    display: flex;
    height: 4.5px;
    border-radius: 2px;
    overflow: hidden;
    gap: 1px;
  }
  .cert-summary {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px 6px;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.4px;
    font-weight: 700;
    color: #232C3A;
  }
  .cs-chip {
    display: inline-flex;
    align-items: center;
    gap: 3.5px;
    white-space: nowrap;
  }
  .cs-dot {
    width: 6px;
    height: 6px;
    border-radius: 1.2px;
    flex-shrink: 0;
  }
  .index-side {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .index-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    flex: 1;
  }
  .idx-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.5px;
    min-width: 0;
  }
  .idx-row {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.15px;
    line-height: 1.18;
    letter-spacing: -0.08px;
    color: #1A222E;
    white-space: nowrap;
    overflow: hidden;
  }
  .idx-sq {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 1px;
    margin-right: 3px;
    vertical-align: 0.5px;
  }
  .idx-num {
    font-family: "Bahnschrift", Arial, sans-serif;
    font-weight: 700;
    color: #184A7E;
    margin-right: 2.5px;
  }
  .idx-loc {
    color: #0E1520;
    font-weight: 700;
  }
  .idx-src {
    color: #5A6472;
    font-size: 8.6px;
  }

  /* BAND 5: DATE AUDIT + VERIFICATION LEGEND FOOTER */
  .footer-band {
    padding: 0 12px 4.5px 12px;
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .audit-bar {
    background: #FFF9EE;
    border: 1.2px solid #B82920;
    border-radius: 2px;
    padding: 2px 7px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.2px;
    line-height: 1.2;
    color: #222834;
    white-space: nowrap;
    overflow: hidden;
  }
  .audit-badge {
    display: inline-block;
    background: #B82920;
    color: #FFFDF8;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.9px;
    font-weight: 700;
    letter-spacing: 0.5px;
    padding: 1px 5px;
    border-radius: 1.5px;
    margin-right: 5px;
  }
  .legend-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 8.95px;
    color: #343C4A;
    padding: 0 2px;
    white-space: nowrap;
  }
  .leg-group {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    white-space: nowrap;
  }
  .leg-item {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    white-space: nowrap;
  }
  .leg-note {
    color: #586270;
    font-style: italic;
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="page">
    <header class="mast">
      <div class="mast-main">
        <div>
          <div class="mast-eyebrow">${esc(EDITION.eyebrow)}</div>
          <h1 class="mast-date">${esc(EDITION.dateTitle)}</h1>
        </div>
        <div class="mast-right">
          <div class="mast-count">${esc(EDITION.countLabel)}</div>
          <div class="mast-count-sub">${esc(EDITION.countSub)}</div>
        </div>
      </div>
      <div class="mast-ribbon">${ribbonParts}</div>
    </header>

    <section class="numbers-bar">
      <div class="num-title">${esc(EDITION.numbersLabel)}</div>
      ${numbersHtml}
    </section>

    <main class="body">
      <section class="hero-stage">
        ${leadCard(lead, heroDims[lead.slot][0], heroDims[lead.slot][1])}
        <div class="colead-col">
          ${coLeads.map((s) => coLeadCard(s, heroDims[s.slot][0], heroDims[s.slot][1])).join('')}
        </div>
      </section>

      <section class="sub-grid">
        ${mid.map((s) => subCard(s, subDims[s.slot][0], subDims[s.slot][1])).join('')}
      </section>

      <section class="sub-grid">
        ${bot.map((s) => subCard(s, subDims[s.slot][0], subDims[s.slot][1])).join('')}
      </section>

      <section class="lower-band">
        <div class="atlas-side">
          <div class="band-head"><span>WHERE IT HAPPENED</span><span class="band-head-sub">1–11 + dots #12–33</span></div>
          <div class="atlas-frame">
            <canvas data-art="map" width="686" height="370"></canvas>
          </div>
          <div class="atlas-cap">6 continents · 15 regions · 33 dated stories</div>
          <div class="cert-mix-box">
            <div class="cert-bar">${certBarSegs}</div>
            <div class="cert-summary">${certSummary}</div>
          </div>
        </div>
        <div class="index-side">
          <div class="band-head"><span>ALSO ON SUNDAY 6 DECEMBER</span><span class="band-head-sub">22 more dated & sourced dispatches · square = verification tier</span></div>
          <div class="index-cols">
            <div class="idx-col">${INDEX_LEFT.map(indexRow).join('')}</div>
            <div class="idx-col">${INDEX_RIGHT.map(indexRow).join('')}</div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer-band">
      <div class="audit-bar">
        <span class="audit-badge">DATE AUDIT</span>${esc(EDITION.dateAudit)}
      </div>
      <div class="legend-bar">
        <div class="leg-group"><strong>VERIFICATION:</strong> ${legendHtml}</div>
        <span class="leg-note">Original editorial Canvas illustrations, not photos · All 33 stories verified 6 Dec 2026</span>
      </div>
    </footer>
  </div>

  <script>${getCanvasArtScript(JSON.stringify(allPins))}</script>
  <script>
    window.__artRendered = window.renderAllEditorialArt();
  </script>
</body>
</html>`;
}
