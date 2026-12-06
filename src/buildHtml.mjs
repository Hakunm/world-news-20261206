// Builds the unified 1024x1024 V5 Global Dispatch Atlas + 12 Illustrated Scenes + 15-Item Sourced Ledger
// covering 27 dated, explicitly sourced dispatches (35+ distinct news facts) across 6 continents & 13 regions.
import { EDITION, STORIES, LEDGER_COLUMNS } from './stories.mjs';
import { getCanvasArtScript } from './canvasArt.mjs';

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pinBadge(num, color) {
  return `<span class="pin" style="background:${color}">${esc(num)}</span>`;
}

function storyCard(story, { cls, canvasW, canvasH, cssH, showBeat = false }) {
  return `
    <article class="card ${cls}">
      <div class="meta">
        ${pinBadge(story.id, story.accent)}
        <span class="region" style="color:${story.accent}">${esc(story.region)}</span>
        ${showBeat ? `<span class="beat">${esc(story.beat)}</span>` : ''}
      </div>
      <div class="art-frame" style="height:${cssH}px">
        <canvas data-art="${story.slot}" width="${canvasW}" height="${canvasH}"></canvas>
      </div>
      <h2 class="headline">${esc(story.headline)}</h2>
      <p class="deck">${esc(story.deck)}</p>
    </article>`;
}

export function buildEditionHtml() {
  const hero = STORIES.find((s) => s.slot === 'hero');
  const gulf = STORIES.find((s) => s.slot === 'gulf');
  const mid = STORIES.filter((s) => s.tier === 'mid');
  const bot = STORIES.filter((s) => s.tier === 'bot');

  // Collect all 12 primary numbered pins + 15 regional dots for the Robinson Dispatch Atlas
  const allPins = [];
  for (const s of STORIES) {
    for (const p of s.mapPins) allPins.push(p);
  }
  for (const col of LEDGER_COLUMNS) {
    for (const item of col.items) {
      allPins.push({ dot: true, lon: item.lon, lat: item.lat, color: col.color });
    }
  }

  const canvasDims = {
    ukraine: [636, 300],
    boj: [636, 300],
    seoul: [520, 250],
    congo: [520, 250],
    transnet: [520, 250],
    americas: [520, 250],
    weather: [520, 250],
    bondi: [520, 250],
    ai: [520, 250],
    sport: [520, 250],
  };

  const ledgerHtml = LEDGER_COLUMNS.map(
    (col) => `
      <div class="ledger-col">
        <div class="ledger-head" style="border-color:${col.color};color:${col.color}">${esc(col.title)}</div>
        <div class="ledger-list">
          ${col.items
            .map(
              (item) => `
            <div class="ledger-item">
              <strong class="ledger-loc">${esc(item.region)}:</strong> ${esc(item.text)} <span class="ledger-src">(${esc(item.source)})</span>
            </div>`
            )
            .join('')}
        </div>
      </div>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${esc(EDITION.masthead)} — ${esc(EDITION.dateBanner)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F6F1E4;
    color: #141922;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .sheet {
    position: relative;
    width: 1024px;
    height: 1024px;
    padding: 8px 12px 8px 12px;
    display: flex;
    flex-direction: column;
    background: linear-gradient(180deg, #F8F3E8 0%, #F1EBDC 100%);
  }

  /* MASTHEAD */
  .masthead {
    border-top: 4px solid #131822;
    border-bottom: 2px solid #131822;
    padding: 3px 0 4px 0;
    margin-bottom: 6px;
  }
  .mast-top {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 3px;
  }
  .mast-kicker {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.4px;
    font-weight: 700;
    letter-spacing: 0.75px;
    color: #363E4D;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .mast-kicker-right {
    text-align: right;
  }
  .mast-title {
    font-family: "Sitka Banner", Georgia, "Bookman Old Style", serif;
    font-size: 33px;
    font-weight: 700;
    letter-spacing: 1.8px;
    line-height: 0.96;
    color: #111620;
    text-align: center;
  }
  .date-strip {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    background: linear-gradient(90deg, #9C2019 0%, #BC2A20 50%, #9C2019 100%);
    color: #FCF8EE;
    padding: 4px 12px;
    border-radius: 2px;
  }
  .date-text {
    font-family: "Bahnschrift", "Segoe UI", Arial, sans-serif;
    font-size: 23px;
    font-weight: 700;
    letter-spacing: 2.2px;
    line-height: 1.02;
  }
  .date-sub {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.7px;
    color: #F8EDDB;
    border-left: 1.5px solid rgba(252,248,238,0.45);
    padding-left: 10px;
    text-transform: uppercase;
  }

  /* ROW 1: ATLAS + HERO #1 + CO-LEAD #2 */
  .upper-grid {
    display: grid;
    grid-template-columns: 328px 362px 1fr;
    gap: 10px;
    padding-bottom: 6px;
    border-bottom: 1.5px solid #262E3B;
    margin-bottom: 6px;
  }
  .upper-grid > *:not(:last-child) {
    border-right: 1px solid #C5B9A0;
    padding-right: 10px;
  }
  .atlas-box {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .atlas-frame {
    width: 100%;
    height: 170px;
    border: 1.2px solid #243648;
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
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 10.6px;
    line-height: 1.24;
    color: #2A313D;
  }
  .atlas-cap strong {
    color: #131B28;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    letter-spacing: 0.3px;
  }

  /* ROW 2 & ROW 3: 5 BALANCED ILLUSTRATED PLATES EACH */
  .five-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 9px;
    padding-bottom: 6px;
    border-bottom: 1.5px solid #262E3B;
    margin-bottom: 6px;
  }
  .five-grid .card:not(:last-child) {
    border-right: 1px solid #C5B9A0;
    padding-right: 8px;
  }

  /* CARD SHARED */
  .card {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 4px;
    line-height: 1;
    height: 15px;
  }
  .pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #FCF8EE;
    font-family: "Bahnschrift", Arial, sans-serif;
    font-size: 9.6px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .region {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.45px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .beat {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 8.8px;
    font-weight: 600;
    color: #59616E;
    letter-spacing: 0.35px;
    text-transform: uppercase;
    margin-left: auto;
    white-space: nowrap;
  }

  .art-frame {
    width: 100%;
    border: 1.15px solid #242C38;
    border-radius: 2px;
    overflow: hidden;
    background: #DCE8F0;
  }
  .art-frame canvas {
    display: block;
    width: 100%;
    height: 100%;
  }

  .hero-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 17.5px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.2px;
    color: #11151D;
    margin-top: 1px;
  }
  .hero-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11.1px;
    line-height: 1.24;
    color: #242B36;
  }

  .gulf-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 16.6px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.2px;
    color: #11151D;
    margin-top: 1px;
  }
  .gulf-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 10.9px;
    line-height: 1.24;
    color: #242B36;
  }

  .mini-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 14.3px;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.2px;
    color: #11151D;
    margin-top: 1px;
  }
  .mini-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 10.4px;
    line-height: 1.22;
    color: #242B36;
  }

  /* ROW 4: SOURCED GLOBAL DISPATCH LEDGER (15 ADDITIONAL VERIFIED DEC 6 STORIES) */
  .ledger-wrap {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-height: 0;
  }
  .ledger-banner {
    background: #141D2B;
    color: #FAF4E6;
    padding: 3px 9px;
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.85px;
    text-transform: uppercase;
  }
  .ledger-banner-note {
    color: #F4CE74;
    font-size: 10px;
    letter-spacing: 0.6px;
  }
  .ledger-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    flex: 1;
  }
  .ledger-col:not(:last-child) {
    border-right: 1px solid #C5B9A0;
    padding-right: 10px;
  }
  .ledger-head {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.75px;
    border-bottom: 1.5px solid;
    padding-bottom: 2px;
    margin-bottom: 4px;
    text-transform: uppercase;
  }
  .ledger-list {
    display: flex;
    flex-direction: column;
    gap: 5.5px;
  }
  .ledger-item {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11px;
    line-height: 1.26;
    color: #1F2630;
  }
  .ledger-loc {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.6px;
    color: #111620;
    letter-spacing: 0.3px;
  }
  .ledger-src {
    color: #555E6C;
    font-size: 10.2px;
  }
</style>
</head>
<body>
  <main class="sheet">
    <header class="masthead">
      <div class="mast-top">
        <span class="mast-kicker">${esc(EDITION.kickerLeft)}</span>
        <h1 class="mast-title">${esc(EDITION.masthead)}</h1>
        <span class="mast-kicker mast-kicker-right">${esc(EDITION.kickerRight)}</span>
      </div>
      <div class="date-strip">
        <span class="date-text">${esc(EDITION.dateBanner)}</span>
        <span class="date-sub">${esc(EDITION.dateSub)}</span>
      </div>
    </header>

    <section class="upper-grid">
      <div class="atlas-box">
        <div class="atlas-frame">
          <canvas data-art="map" width="960" height="476"></canvas>
        </div>
        <p class="atlas-cap"><strong>WORLD DISPATCH ATLAS:</strong> ${esc(EDITION.atlasCaption)}</p>
      </div>
      ${storyCard(hero, { cls: 'hero-card', canvasW: 954, canvasH: 344, cssH: 130, showBeat: true })}
      ${storyCard(gulf, { cls: 'gulf-card', canvasW: 780, canvasH: 344, cssH: 130, showBeat: true })}
    </section>

    <section class="five-grid">
      ${mid
        .map((s) => {
          const [cw, ch] = canvasDims[s.slot];
          return storyCard(s, { cls: 'mini-card', canvasW: cw, canvasH: ch, cssH: 96 });
        })
        .join('')}
    </section>

    <section class="five-grid">
      ${bot
        .map((s) => {
          const [cw, ch] = canvasDims[s.slot];
          return storyCard(s, { cls: 'mini-card', canvasW: cw, canvasH: ch, cssH: 96 });
        })
        .join('')}
    </section>

    <section class="ledger-wrap">
      <div class="ledger-banner">
        <span>MORE WORLD DISPATCHES · SUNDAY, 6 DECEMBER 2026</span>
        <span class="ledger-banner-note">15 ADDITIONAL SOURCED REPORTS · EVERY CONTINENT COVERED</span>
      </div>
      <div class="ledger-grid">
        ${ledgerHtml}
      </div>
    </section>
  </main>

  <script>${getCanvasArtScript(JSON.stringify(allPins))}</script>
  <script>
    window.__artRendered = window.renderAllEditorialArt();
  </script>
</body>
</html>`;
}
