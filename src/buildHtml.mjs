// Builds the unified 1024x1024 luminous daylight Global Dispatch Atlas & Illustrated Broadsheet (Edition v4).
import { EDITION, STORIES } from './stories.mjs';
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

function storyCard(story, { cls, canvasW, canvasH, cssH, compactMeta = false }) {
  return `
    <article class="card ${cls}">
      <div class="meta">
        ${pinBadge(story.id, story.accent)}
        <span class="region" style="color:${story.accent}">${esc(story.region)}</span>
        ${compactMeta ? '' : `<span class="beat">${esc(story.beat)}</span>`}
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
  const mid = ['gulf', 'ukraine', 'boj'].map((slot) => STORIES.find((s) => s.slot === slot));
  const bot = ['congo', 'americas', 'bondi', 'sport'].map((slot) => STORIES.find((s) => s.slot === slot));

  // Collect all 14 global map pins for the Robinson-style Dispatch Atlas
  const allPins = [];
  for (const s of STORIES) {
    for (const p of s.mapPins) allPins.push(p);
  }
  for (const d of EDITION.mapDispatches) {
    allPins.push({ num: d.num, lon: d.lon, lat: d.lat, color: d.color });
  }
  for (const w of EDITION.wireItems) {
    allPins.push({ num: w.num, lon: w.lon, lat: w.lat, color: w.color });
  }

  const mapDispatchHtml = EDITION.mapDispatches
    .map(
      (d) =>
        `<div class="atlas-brief">${pinBadge(d.num, d.color)}<span class="atlas-text"><strong style="color:${d.color}">${esc(d.tag)}:</strong> ${esc(d.text)}</span></div>`
    )
    .join('');

  const wireHtml = EDITION.wireItems
    .map(
      (item) =>
        `<span class="wire-item"><span class="wire-pin" style="background:${item.color}">${esc(item.num)}</span><strong class="wire-tag">${esc(item.tag)}:</strong> ${esc(item.text)}</span>`
    )
    .join('<span class="wire-dot">•</span>');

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
    padding: 10px 14px 10px 14px;
    display: flex;
    flex-direction: column;
    background:
      radial-gradient(ellipse at 22% 10%, rgba(255,253,248,0.85), transparent 58%),
      linear-gradient(180deg, #F8F3E8 0%, #F1EBDC 100%);
  }

  /* MASTHEAD */
  .masthead {
    border-top: 4px solid #131822;
    border-bottom: 2px solid #131822;
    padding: 4px 0 5px 0;
    margin-bottom: 8px;
  }
  .mast-top {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: baseline;
    gap: 10px;
    margin-bottom: 4px;
  }
  .mast-kicker {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.8px;
    font-weight: 700;
    letter-spacing: 0.9px;
    color: #363E4D;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .mast-kicker-right {
    text-align: right;
  }
  .mast-title {
    font-family: "Sitka Banner", Georgia, "Bookman Old Style", serif;
    font-size: 37px;
    font-weight: 700;
    letter-spacing: 2px;
    line-height: 0.98;
    color: #111620;
    text-align: center;
  }
  .date-strip {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    background: linear-gradient(90deg, #9C2019 0%, #BC2A20 50%, #9C2019 100%);
    color: #FCF8EE;
    padding: 5px 14px;
    border-radius: 2px;
  }
  .date-text {
    font-family: "Bahnschrift", "Segoe UI", Arial, sans-serif;
    font-size: 25.5px;
    font-weight: 700;
    letter-spacing: 2.6px;
    line-height: 1.02;
  }
  .date-sub {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.4px;
    font-weight: 600;
    letter-spacing: 0.95px;
    color: #F7ECDA;
    border-left: 1.5px solid rgba(252,248,238,0.45);
    padding-left: 12px;
    text-transform: uppercase;
  }

  /* UPPER TIER: GLOBAL DISPATCH ATLAS (LEFT) + LEAD STORY #1 (RIGHT) */
  .upper-grid {
    display: grid;
    grid-template-columns: 506px 1fr;
    gap: 13px;
    padding-bottom: 8px;
    border-bottom: 1.5px solid #262E3B;
    margin-bottom: 8px;
  }
  .atlas-col {
    border-right: 1px solid #C5B9A0;
    padding-right: 13px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .atlas-frame {
    width: 100%;
    height: 222px;
    border: 1.25px solid #2A3C4E;
    border-radius: 2px;
    overflow: hidden;
    background: #C4DFEE;
    box-shadow: 0 1px 2px rgba(14,22,34,0.14);
  }
  .atlas-frame canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .atlas-briefs {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding-top: 2px;
  }
  .atlas-brief {
    display: flex;
    align-items: center;
    gap: 5px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11.4px;
    line-height: 1.2;
    color: #202630;
    white-space: nowrap;
    overflow: hidden;
  }
  .atlas-brief .pin {
    width: 15px;
    height: 15px;
    font-size: 9.8px;
  }

  /* MIDDLE TIER: 3 LARGE EDITORIAL PLATES (#2 GULF, #3 KYIV, #4 TOKYO) */
  .mid-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    padding-bottom: 8px;
    border-bottom: 1.5px solid #262E3B;
    margin-bottom: 8px;
  }

  /* BOTTOM TIER: 4 CRISP CONTINENTAL PLATES (#5 AFRICA, #6 AMERICAS, #7 OCEANIA, #8 SPORT) */
  .bot-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 11px;
    flex: 1;
  }

  .mid-grid .card:not(:last-child) {
    border-right: 1px solid #C5B9A0;
    padding-right: 11px;
  }
  .bot-grid .card:not(:last-child) {
    border-right: 1px solid #C5B9A0;
    padding-right: 10px;
  }

  /* SHARED CARD STYLING */
  .card {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 5px;
    line-height: 1;
    height: 16px;
  }
  .pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    color: #FCF8EE;
    font-family: "Bahnschrift", Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .region {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    letter-spacing: 0.65px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .beat {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.5px;
    font-weight: 600;
    color: #59616E;
    letter-spacing: 0.45px;
    text-transform: uppercase;
    margin-left: auto;
    white-space: nowrap;
  }

  .art-frame {
    width: 100%;
    border: 1.2px solid #242C38;
    border-radius: 2px;
    overflow: hidden;
    background: #DCE8F0;
    box-shadow: 0 1px 2px rgba(14,18,26,0.14);
  }
  .art-frame canvas {
    display: block;
    width: 100%;
    height: 100%;
  }

  .hero-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 22.6px;
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.2px;
    color: #11151D;
    margin-top: 2px;
  }
  .hero-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 12.9px;
    line-height: 1.27;
    color: #262D38;
  }

  .mid-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.18px;
    color: #11151D;
    margin-top: 2px;
  }
  .mid-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 12.5px;
    line-height: 1.26;
    color: #262D38;
  }

  .bot-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 17.5px;
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.2px;
    color: #11151D;
    margin-top: 2px;
  }
  .bot-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11.8px;
    line-height: 1.25;
    color: #262D38;
  }

  /* GLOBAL WIRE STRIP */
  .wire {
    margin-top: 6px;
    background: #141D2B;
    color: #F4EFE2;
    padding: 7px 10px;
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11px;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
  }
  .wire-prefix {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11.2px;
    font-weight: 700;
    letter-spacing: 0.85px;
    background: #D8962C;
    color: #111620;
    padding: 2px 7px;
    border-radius: 1.5px;
    flex-shrink: 0;
  }
  .wire-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .wire-pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #FCF8EE;
    font-family: "Bahnschrift", Arial, sans-serif;
    font-size: 9.2px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .wire-tag {
    color: #F7D37A;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    letter-spacing: 0.35px;
  }
  .wire-dot {
    color: #7D8C9E;
    margin: 0 1px;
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
      <div class="atlas-col">
        <div class="atlas-frame">
          <canvas data-art="map" width="984" height="444"></canvas>
        </div>
        <div class="atlas-briefs">
          ${mapDispatchHtml}
        </div>
      </div>
      ${storyCard(hero, { cls: 'hero-card', canvasW: 954, canvasH: 344, cssH: 172 })}
    </section>

    <section class="mid-grid">
      ${mid.map((s) => storyCard(s, { cls: 'mid-card', canvasW: 636, canvasH: 300, cssH: 150 })).join('')}
    </section>

    <section class="bot-grid">
      ${bot.map((s) => storyCard(s, { cls: 'bot-card', canvasW: 472, canvasH: 276, cssH: 138, compactMeta: true })).join('')}
    </section>

    <footer class="wire">
      <span class="wire-prefix">${esc(EDITION.wirePrefix)}</span>
      ${wireHtml}
    </footer>
  </main>

  <script>${getCanvasArtScript(JSON.stringify(allPins))}</script>
  <script>
    window.__artRendered = window.renderAllEditorialArt();
  </script>
</body>
</html>`;
}
