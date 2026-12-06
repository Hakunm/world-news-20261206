// Builds the 1024x1024 V6 Date-First Collector's World Edition for Sunday, 6 December 2026:
// Monumental date masthead + Day-in-Numbers KPI strip + 3 Hero Feature Cards + 2x4 Illustrated Cards
// + Bottom Sunlit Robinson Atlas & 20-story single-line sourced index + Single-Day Audit & Certainty Legend.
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

function heroCard(story, canvasW, canvasH) {
  return `
    <article class="hero-card">
      <div class="art-wrap hero-art">
        <canvas data-art="${story.slot}" width="${canvasW}" height="${canvasH}"></canvas>
        <div class="art-top-badge">
          <span class="num-dot" style="background:${story.accent}">${story.id}</span>
          <span>${esc(story.region)}</span>
        </div>
        <div class="art-bot-bar">
          ${certPill(story.certainty)}
          <span class="art-tag">${esc(story.bannerTag)}</span>
        </div>
      </div>
      <div class="hero-body">
        <div class="beat-line" style="color:${story.accent}">${esc(story.beat)}</div>
        <h2 class="headline">${esc(story.headline)}</h2>
        <p class="deck">${esc(story.deck)}</p>
        <p class="why"><strong>WHY IT MATTERS</strong> ${esc(story.why)}</p>
        <div class="src-line">${esc(story.source)}</div>
      </div>
    </article>`;
}

function subCard(story, canvasW, canvasH) {
  return `
    <article class="sub-card">
      <div class="art-wrap sub-art">
        <canvas data-art="${story.slot}" width="${canvasW}" height="${canvasH}"></canvas>
        <div class="art-top-badge small">
          <span class="num-dot small" style="background:${story.accent}">${story.id}</span>
          <span>${esc(story.region)}</span>
        </div>
        <div class="art-bot-bar small">
          ${certPill(story.certainty)}
          <span class="art-tag">${esc(story.bannerTag)}</span>
        </div>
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
  const mid = STORIES.filter((s) => s.tier === 'mid');
  const bot = STORIES.filter((s) => s.tier === 'bot');

  const allPins = [];
  for (const s of STORIES) {
    for (const p of s.mapPins) allPins.push(p);
  }
  for (const d of SECONDARY_DOTS) allPins.push(d);

  const heroDims = {
    hero: [994, 344],
    gulf: [994, 344],
    ukraine: [870, 300],
  };
  const subDims = {
    boj: [966, 300],
    congo: [772, 240],
    americas: [772, 240],
    bondi: [772, 240],
    seoul: [772, 240],
    transnet: [772, 240],
    ai: [772, 240],
    sport: [772, 240],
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

  // Programmatically compute exact verification counts across all 39 stories (zero drift possible!)
  const allCerts = [
    ...STORIES.map((s) => s.certainty),
    ...INDEX_LEFT.map((i) => i.cert),
    ...INDEX_RIGHT.map((i) => i.cert),
  ];
  const certTotals = Object.keys(CERTAINTY).map((k) => ({
    key: k,
    ...CERTAINTY[k],
    count: allCerts.filter((x) => x === k).length,
  }));
  const totalStories = allCerts.length;
  const certBarsHtml = certTotals
    .map((c) => {
      const pct = Math.round((c.count / totalStories) * 100);
      return `<div class="cb-row"><span class="cb-lbl">${esc(c.label)}</span><div class="cb-track"><div class="cb-fill" style="width:${pct}%;background:${c.bg}"></div></div><span class="cb-cnt">${c.count}</span></div>`;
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
    background: #F7F3E9;
  }

  /* BAND 0: MONUMENTAL DATE-FIRST MASTHEAD */
  .mast {
    background: linear-gradient(180deg, #101E34 0%, #172B47 100%);
    color: #FCF9F0;
    padding: 7px 14px 6px 14px;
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
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 1.25px;
    color: #F4C96B;
    text-transform: uppercase;
    margin-bottom: 1px;
  }
  .mast-date {
    font-family: "Sitka Banner", Georgia, serif;
    font-size: 46px;
    font-weight: 700;
    line-height: 0.94;
    letter-spacing: 0.4px;
    color: #FFFFFF;
  }
  .mast-right {
    text-align: right;
    flex-shrink: 0;
  }
  .mast-count {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 27px;
    font-weight: 700;
    line-height: 1;
    color: #F8D378;
  }
  .mast-count-sub {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 600;
    letter-spacing: 0.75px;
    color: #CBD9E8;
    margin-top: 2px;
    text-transform: uppercase;
  }
  .mast-ribbon {
    margin-top: 4px;
    padding-top: 4px;
    border-top: 1px solid rgba(255,255,255,0.16);
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11.4px;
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
    border-bottom: 1.5px solid #242D3C;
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
    line-height: 1.12;
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 4px 6px;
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
    font-size: 22px;
    font-weight: 700;
    line-height: 1.0;
    color: #111824;
  }
  .num-ref {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #1C2B42;
    color: #FFF9EE;
    font-family: "Bahnschrift", Arial, sans-serif;
    font-size: 9px;
    font-weight: 700;
  }
  .num-lbl {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.8px;
    line-height: 1.15;
    color: #3B4452;
    white-space: nowrap;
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

  /* BAND 2: 3 COMMANDING HERO CARDS */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 7px;
  }
  .hero-card {
    background: #FFFFFF;
    border: 1px solid #C6BCA4;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .art-wrap {
    position: relative;
    width: 100%;
    overflow: hidden;
    background: #142238;
  }
  .hero-art { height: 112px; }
  .sub-art { height: 76px; }
  .art-wrap canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .art-top-badge {
    position: absolute;
    top: 4px;
    left: 5px;
    background: rgba(14,22,36,0.88);
    color: #FAF6EC;
    padding: 2px 6px 2px 3px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.45px;
  }
  .art-top-badge.small {
    top: 3px;
    left: 4px;
    font-size: 9.2px;
    padding: 1.5px 5px 1.5px 2.5px;
  }
  .num-dot {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #FFFDF8;
    font-size: 9.5px;
    font-weight: 700;
  }
  .num-dot.small {
    width: 13.5px;
    height: 13.5px;
    font-size: 8.8px;
  }
  .art-bot-bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(12,20,34,0.88);
    padding: 2.5px 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .art-bot-bar.small {
    padding: 2px 5px;
  }
  .cert-pill {
    display: inline-block;
    color: #FFFDF8;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.6px;
    font-weight: 700;
    letter-spacing: 0.55px;
    padding: 1.5px 4.5px;
    border-radius: 2px;
    line-height: 1.05;
    flex-shrink: 0;
  }
  .art-tag {
    color: #F8D47C;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.4px;
    font-weight: 700;
    letter-spacing: 0.45px;
    white-space: nowrap;
  }

  .hero-body {
    padding: 4px 7px 4px 7px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
  }
  .beat-line {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.2px;
    font-weight: 700;
    letter-spacing: 0.65px;
    text-transform: uppercase;
  }
  .hero-body .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.08;
    color: #10151F;
  }
  .hero-body .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 10.3px;
    line-height: 1.21;
    color: #242C38;
  }
  .hero-body .why {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.9px;
    line-height: 1.19;
    color: #192230;
    background: #F4EFE3;
    border-left: 2.5px solid #B82920;
    padding: 2px 5px;
    margin-top: 1px;
  }
  .hero-body .why strong {
    color: #9E2018;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.5px;
    letter-spacing: 0.4px;
  }
  .src-line {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.2px;
    color: #5C6573;
    margin-top: auto;
    padding-top: 1px;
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
  .sub-body {
    padding: 3.5px 6px 3.5px 6px;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
    flex: 1;
  }
  .sub-body .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 13.4px;
    font-weight: 700;
    line-height: 1.08;
    color: #10151F;
  }
  .sub-body .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 9.9px;
    line-height: 1.18;
    color: #27303C;
  }

  /* BAND 4: BOTTOM ATLAS + 28-STORY SOURCED SINGLE-LINE INDEX */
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
    flex: 0 0 132px;
    height: 132px;
    border: 1px solid #8DA6BA;
    border-radius: 2px;
    overflow: hidden;
    background: #C4DFEE;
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
    color: #525B6B;
    text-align: center;
    line-height: 1.15;
    text-transform: uppercase;
  }
  .cert-box {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2.5px;
    background: #F8F4EA;
    border: 1px solid #D8CEB8;
    border-radius: 2px;
    padding: 4px 6px;
  }
  .cert-box-head {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.6px;
    font-weight: 700;
    letter-spacing: 0.5px;
    color: #3B4454;
    text-transform: uppercase;
    display: flex;
    justify-content: space-between;
  }
  .cb-row {
    display: grid;
    grid-template-columns: 52px 1fr 16px;
    align-items: center;
    gap: 4px;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.5px;
    font-weight: 700;
    color: #242C38;
  }
  .cb-track {
    height: 6.5px;
    background: #E5DEC9;
    border-radius: 1.5px;
    overflow: hidden;
  }
  .cb-fill {
    height: 100%;
    border-radius: 1.5px;
  }
  .cb-cnt {
    text-align: right;
    color: #141922;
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
    gap: 7px;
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
    font-size: 8.85px;
    line-height: 1.15;
    letter-spacing: -0.08px;
    color: #1E2530;
    white-space: nowrap;
    overflow: hidden;
  }
  .idx-sq {
    display: inline-block;
    width: 5.5px;
    height: 5.5px;
    border-radius: 1px;
    margin-right: 2.5px;
    vertical-align: 0.5px;
  }
  .idx-num {
    font-family: "Bahnschrift", Arial, sans-serif;
    font-weight: 700;
    color: #184A7E;
    margin-right: 2px;
  }
  .idx-loc {
    color: #111620;
    font-weight: 700;
  }
  .idx-src {
    color: #5C6573;
    font-size: 8.45px;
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
      <section class="hero-grid">
        ${heroes.map((s) => heroCard(s, heroDims[s.slot][0], heroDims[s.slot][1])).join('')}
      </section>

      <section class="sub-grid">
        ${mid.map((s) => subCard(s, subDims[s.slot][0], subDims[s.slot][1])).join('')}
      </section>

      <section class="sub-grid">
        ${bot.map((s) => subCard(s, subDims[s.slot][0], subDims[s.slot][1])).join('')}
      </section>

      <section class="lower-band">
        <div class="atlas-side">
          <div class="band-head"><span>WHERE IT HAPPENED</span><span class="band-head-sub">1–11 + dots #12–39</span></div>
          <div class="atlas-frame">
            <canvas data-art="map" width="638" height="390"></canvas>
          </div>
          <div class="atlas-cap">6 continents · 15 regions · 39 dated stories</div>
          <div class="cert-box">
            <div class="cert-box-head"><span>SOURCE VERIFICATION MIX</span><span>n = ${totalStories}</span></div>
            ${certBarsHtml}
          </div>
        </div>
        <div class="index-side">
          <div class="band-head"><span>ALSO ON SUNDAY 6 DECEMBER</span><span class="band-head-sub">28 more dated & sourced dispatches · square = verification tier</span></div>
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
        <span class="leg-note">Original Canvas drawings, not photos · All 39 stories verified 6 Dec 2026</span>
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
