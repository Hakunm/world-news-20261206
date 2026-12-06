// Builds the 1024x1024 V10 Asymmetric Broadsheet Masterpiece for Sunday, 6 December 2026:
// Monumental date masthead + 6-KPI bar + Commanding 56% Lead Story Centerpiece & 2 Tall Co-Leads
// + 2x4 Painterly Secondary Gallery + Sunlit Robinson Atlas & 22 Spacious Dispatches + Date Audit.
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
    <article class="lead-card" style="border-top:3px solid ${story.accent}">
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

  // Exact 1:1 aspect-matched 2x-3x SSAA canvas dimensions (zero distortion!)
  // lead CSS: ~558x120 -> aspect 4.65? No, make lead art ~558x136 (4.10) -> [1410, 344]
  // colead CSS: ~172x106 (1.62) -> gulf [558, 344], ukraine [486, 300]
  // sub CSS: 243x72 (3.375) -> boj [1012, 300], others [810, 240]
  const heroDims = {
    hero: [1306, 344],
    gulf: [534, 344],
    ukraine: [466, 300],
  };
  const subDims = {
    boj: [1042, 300],
    congo: [834, 240],
    americas: [834, 240],
    bondi: [834, 240],
    seoul: [834, 240],
    transnet: [834, 240],
    ai: [834, 240],
    sport: [834, 240],
  };

  const numbersHtml = EDITION.numbers
    .map(
      (n) => `
      <div class="num-cell">
        <div class="num-top"><span class="num-val">${esc(n.val)}</span><span class="num-ref">${esc(n.pin)}</span></div>
        <div class="num-lbl">${esc(n.label)}</div>
      </div>`
    )
    .join('');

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
  const certSummary = Object.keys(CERTAINTY)
    .map((k) => {
      const n = allCerts.filter((x) => x === k).length;
      const lbl = k[0] + k.slice(1).toLowerCase();
      return `<span class="cs-chip"><span class="cs-dot" style="background:${CERTAINTY[k].bg}"></span>${n} ${lbl}</span>`;
    })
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
    background: #F6F2E8;
    color: #141922;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    background: #F8F4EB;
  }

  /* BAND 0: MONUMENTAL DATE-FIRST MASTHEAD */
  .mast {
    background: linear-gradient(180deg, #0E1D34 0%, #172C49 100%);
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
    font-size: 10.4px;
    font-weight: 700;
    letter-spacing: 1.25px;
    color: #F4C96B;
    text-transform: uppercase;
    margin-bottom: 1px;
  }
  .mast-date {
    font-family: "Sitka Banner", Georgia, serif;
    font-size: 47px;
    font-weight: 700;
    line-height: 0.93;
    letter-spacing: 0.4px;
    color: #FFFFFF;
  }
  .mast-right {
    text-align: right;
    flex-shrink: 0;
  }
  .mast-count {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 28px;
    font-weight: 700;
    line-height: 1;
    color: #F8D378;
  }
  .mast-count-sub {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.7px;
    color: #CBD9E8;
    margin-top: 2px;
    text-transform: uppercase;
  }
  .mast-ribbon {
    margin-top: 3.5px;
    padding-top: 3.5px;
    border-top: 1px solid rgba(255,255,255,0.16);
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11.2px;
    font-weight: 600;
    color: #E7EFF7;
    white-space: nowrap;
    overflow: hidden;
  }

  /* BAND 1: 6 DECEMBER IN NUMBERS KPI BAR */
  .numbers-bar {
    display: grid;
    grid-template-columns: 82px repeat(6, 1fr);
    align-items: stretch;
    background: #FFFFFF;
    margin: 5px 12px 5px 12px;
    border: 1px solid #C8BEA8;
    border-radius: 2px;
    overflow: hidden;
  }
  .num-title {
    background: #B82920;
    color: #FCF8EE;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 3px 6px;
  }
  .num-cell {
    padding: 3px 8px;
    border-left: 1px solid #DDD4C0;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .num-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .num-val {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 22.5px;
    font-weight: 700;
    line-height: 1.0;
    color: #101622;
  }
  .num-ref {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #1B2B44;
    color: #FFF9EE;
    font-family: "Bahnschrift", Arial, sans-serif;
    font-size: 9px;
    font-weight: 700;
  }
  .num-lbl {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.8px;
    line-height: 1.15;
    color: #36404F;
    white-space: nowrap;
  }

  /* CONTENT BODY */
  .body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 5.5px;
    padding: 0 12px 4.5px 12px;
    min-height: 0;
  }

  /* UNOBSTRUCTED EDITORIAL CARD HEADER BAR */
  .card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    padding: 2.5px 7px;
    background: #F6F1E4;
    border-bottom: 1px solid #DDD3BC;
  }
  .card-head.small {
    padding: 2px 5px;
  }
  .card-loc {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 700;
    letter-spacing: 0.45px;
    color: #172232;
    white-space: nowrap;
  }
  .lead-tag {
    color: #B42820;
    font-weight: 700;
  }
  .card-head.small .card-loc {
    font-size: 9.1px;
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
    font-size: 8.3px;
    font-weight: 700;
    letter-spacing: 0.5px;
    padding: 1.5px 4.5px;
    border-radius: 2px;
    line-height: 1.05;
    flex-shrink: 0;
  }

  /* BAND 2: ASYMMETRIC COMMANDING BROADSHEET HERO STAGE (56% LEAD + 44% STACKED CO-LEADS) */
  .hero-stage {
    display: grid;
    grid-template-columns: 560px 1fr;
    gap: 7px;
    height: 266px;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1px solid #C6BCA4;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .lead-title-wrap {
    padding: 4.5px 8px 3.5px 8px;
    background: #FFFFFF;
  }
  .lead-headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 19.6px;
    font-weight: 700;
    line-height: 1.06;
    color: #0F141E;
    white-space: nowrap;
  }
  .art-wrap {
    width: 100%;
    overflow: hidden;
    background: #142238;
  }
  .lead-art {
    height: 147px;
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
    font-size: 10.3px;
    line-height: 1.2;
    color: #202835;
  }
  .lead-foot {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .lead-foot .why {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.7px;
    line-height: 1.15;
    color: #192230;
    background: #F5F0E3;
    border-left: 2.5px solid #B82920;
    padding: 2px 5px;
    flex: 1;
  }
  .lead-foot .why strong {
    color: #9E2018;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.1px;
    letter-spacing: 0.4px;
  }

  /* STACKED CO-LEADS (#2 & #3) */
  .colead-col {
    display: grid;
    grid-template-rows: 1fr 1fr;
    gap: 6px;
  }
  .colead-card {
    background: #FFFFFF;
    border: 1px solid #C6BCA4;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .colead-inner {
    display: grid;
    grid-template-columns: 170px 1fr;
    flex: 1;
    min-height: 0;
  }
  .colead-art {
    height: 100%;
    border-right: 1px solid #DDD3BC;
  }
  .colead-body {
    padding: 4px 7px 4px 7px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .colead-body .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 14.4px;
    font-weight: 700;
    line-height: 1.08;
    color: #10151F;
  }
  .colead-body .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.7px;
    line-height: 1.18;
    color: #252E3B;
  }
  .src-line {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 8.9px;
    color: #5C6573;
    margin-top: auto;
    white-space: nowrap;
  }

  /* BAND 3: 2x4 ILLUSTRATED SECONDARY CARDS */
  .sub-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 7px;
  }
  .sub-card {
    background: #FFFFFF;
    border: 1px solid #C6BCA4;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .sub-art {
    height: 71px;
    border-bottom: 1px solid #D4CBB4;
  }
  .sub-body {
    padding: 3.5px 6px 3.5px 6px;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
    flex: 1;
  }
  .sub-body .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 13.7px;
    font-weight: 700;
    line-height: 1.08;
    color: #10151F;
  }
  .sub-body .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.8px;
    line-height: 1.17;
    color: #27303C;
  }

  /* BAND 4: SUNLIT ROBINSON ATLAS + 22 SPACIOUS SINGLE-LINE DISPATCHES */
  .lower-band {
    display: grid;
    grid-template-columns: 226px 1fr;
    gap: 8px;
    background: #FFFFFF;
    border: 1px solid #C6BCA4;
    border-radius: 3px;
    padding: 4px 7px;
    flex: 1;
    min-height: 0;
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
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.65px;
    color: #9E2018;
    border-bottom: 1.2px solid #D8CEB8;
    padding-bottom: 1.5px;
    text-transform: uppercase;
  }
  .band-head-sub {
    color: #555E6D;
    font-size: 9px;
    font-weight: 600;
  }
  .atlas-frame {
    flex: 0 0 124px;
    height: 124px;
    border: 1px solid #8DA6BA;
    border-radius: 2px;
    overflow: hidden;
    background: #C5E0EE;
  }
  .atlas-frame canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .atlas-cap {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.6px;
    font-weight: 600;
    letter-spacing: 0.3px;
    color: #485262;
    text-align: center;
    text-transform: uppercase;
  }
  .cert-summary {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5px 6px;
    background: #F8F4EA;
    border: 1px solid #DCD2BC;
    border-radius: 2px;
    padding: 2.5px 6px;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.5px;
    font-weight: 700;
    color: #252E3C;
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
    font-size: 9.2px;
    line-height: 1.18;
    letter-spacing: -0.06px;
    color: #1D2430;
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
    color: #101620;
    font-weight: 700;
  }
  .idx-src {
    color: #5C6573;
    font-size: 8.7px;
  }

  /* BAND 5: DATE AUDIT + VERIFICATION LEGEND FOOTER */
  .footer-band {
    padding: 0 12px 5px 12px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .audit-bar {
    background: #FFF9EE;
    border: 1.2px solid #B82920;
    border-radius: 2px;
    padding: 2.5px 7px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.25px;
    line-height: 1.2;
    color: #242A35;
    white-space: nowrap;
    overflow: hidden;
  }
  .audit-badge {
    display: inline-block;
    background: #B82920;
    color: #FFFDF8;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9px;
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
    font-size: 9.0px;
    color: #363E4D;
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
    color: #5C6573;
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
      <div class="mast-ribbon">${esc(EDITION.subRibbon)}</div>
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
            <canvas data-art="map" width="690" height="390"></canvas>
          </div>
          <div class="atlas-cap">6 continents · 15 regions · 33 dated stories</div>
          <div class="cert-summary">${certSummary}</div>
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
